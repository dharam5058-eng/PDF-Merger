// adsense.js
// Add your publisher id in the script tag when enabling AdSense.
// This file provides a helper function to inject an ad slot element easily.

function insertAdSlot(containerId, adClient, adSlot, style = "display:block") {
  const container = document.getElementById(containerId);
  if (!container) return;
  // Remove previous children
  container.innerHTML = `
    <!-- AdSense placeholder: replace ad-client and ad-slot values -->
    <ins class="adsbygoogle"
         style="${style}"
         data-ad-client="${adClient}"
         data-ad-slot="${adSlot}"
         data-ad-format="auto"
         data-full-width-responsive="true"></ins>
    <script>
       (adsbygoogle = window.adsbygoogle || []).push({});
    <\/script>
  `;
}
