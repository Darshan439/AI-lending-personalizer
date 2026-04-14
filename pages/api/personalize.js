export default async function handler(req, res) {
  const { url, adText } = req.body;

  let html = "";

  try {
    const response = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0" },
    });

    html = await response.text();

    
    html = html.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "");

    
    html = html.replace(/<link[^>]*stylesheet[^>]*>/gi, "");

    
    html = html.replace(
      /<head>/i,
      `<head><base href="${url}">`
    );

  } catch (e) {
    html = `
      <!DOCTYPE html>
      <html>
        <body style="font-family:Arial;padding:40px;">
          <h1>Welcome</h1>
          <p>Sample page</p>
        </body>
      </html>
    `;
  }

  
  let ctaText = "Get Offer Now";
  let urgencyText = "Limited time only!";

  const lowerAd = adText?.toLowerCase() || "";

  if (lowerAd.includes("50") || lowerAd.includes("off")) {
    ctaText = "Grab 50% Discount";
    urgencyText = "Hurry! Offer ends today!";
  } else if (lowerAd.includes("free")) {
    ctaText = "Claim Free Offer";
    urgencyText = "Free deal available now!";
  } else if (lowerAd.includes("new")) {
    ctaText = "Explore New Arrivals";
    urgencyText = "Check out latest products!";
  }

  
  if (adText && adText.trim() !== "") {
    html = html.replace(
      /<h1[^>]*>[\s\S]*?<\/h1>/i,
      `<h1 style="color:#ff4d4d;">${adText}</h1>`
    );
  }

  
  html = html.replace(
    /<p[^>]*>[\s\S]*?<\/p>/i,
    `<p style="font-weight:500;">${urgencyText}</p>`
  );

  
  html = html.replace(
    "<body>",
    `<body>
      <div style="
        background:#ff4d4d;
        color:white;
        text-align:center;
        padding:10px;
        font-weight:bold;
        font-size:14px;">
        ${adText} — Personalized for you
      </div>`
  );

  
  html = html.replace(
    /<article[\s\S]*?<\/article>/i,
    (match) =>
      `<div style="border:3px solid #ff4d4d;padding:10px;border-radius:8px;">
        ${match}
      </div>`
  );

  
  html += `
    <div style="position:fixed;bottom:30px;right:30px;z-index:9999;">
      <button onclick="window.scrollTo({ top: 300, behavior: 'smooth' })" style="
        padding:14px 26px;
        background:#ff4d4d;
        color:white;
        border:none;
        border-radius:8px;
        font-size:16px;
        cursor:pointer;
        box-shadow:0 6px 14px rgba(0,0,0,0.25);
      ">
        ${ctaText}
      </button>
    </div>

    <div style="position:fixed;top:10px;right:10px;
      background:black;color:white;padding:6px 10px;
      font-size:12px;z-index:9999;">
      Personalized Version
    </div>
  `;

  return res.status(200).json({ personalized: html });
}