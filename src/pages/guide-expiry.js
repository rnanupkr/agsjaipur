const { articleBody } = require("../lib/article");

const page = {
  path: "/guides/how-to-read-expiry-dates/",
  title: "How to Read Expiry Dates on Packaged Food in India",
  h1Text: "How to Read Expiry Dates and Labels on Packaged Food",
  headline: "How to Read Expiry Dates and Labels on Packaged Food in India",
  description:
    "What use by, expiry, best before and date of manufacture mean on Indian food packs, plus a quick 30-second label check before you buy groceries.",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides/" },
    { name: "Reading Expiry Dates", path: "/guides/how-to-read-expiry-dates/" },
  ],
  published: "2026-12-16",
  updated: "2026-12-16",
  article: true,
};

const intro = `
          <p class="lead answer">On packaged food in India, the <strong>use by</strong> or <strong>expiry</strong> date is the last date the food should be eaten, while <strong>best before</strong> is the date until which it keeps its best quality if stored as instructed. The <strong>date of manufacture</strong> or <strong>packing</strong> tells you when it was made or packed. Always check the use-by or expiry date first, and follow the storage instructions on the pack.</p>
          <nav class="toc" aria-label="In this guide">
            <p class="toc__title">In this guide</p>
            <ol>
              <li><a href="#dates">What each date on the pack means</a></li>
              <li><a href="#check">The 30-second label check</a></li>
              <li><a href="#other">Other things printed on the label</a></li>
              <li><a href="#home">Keeping track of dates at home</a></li>
            </ol>
          </nav>`;

const content = `
          <h2 id="dates">What each date on the pack means</h2>
          <div class="table-wrap">
            <table>
              <caption>Dates commonly printed on packaged food in India</caption>
              <thead><tr><th scope="col">Label wording</th><th scope="col">What it means</th><th scope="col">What to do</th></tr></thead>
              <tbody>
                <tr><th scope="row">Use by / Expiry date</th><td>The last date the food should be consumed</td><td>Do not eat after this date</td></tr>
                <tr><th scope="row">Best before</th><td>Food keeps its best quality until this date, if stored as directed</td><td>Prefer to use before this date; check the pack for any other guidance</td></tr>
                <tr><th scope="row">Date of manufacture (Mfd.)</th><td>When the product was made</td><td>Helps you judge freshness</td></tr>
                <tr><th scope="row">Date of packing (Pkd.)</th><td>When the product was packed</td><td>Useful for items like grains and pulses</td></tr>
              </tbody>
            </table>
          </div>
          <p>Some packs give a full date; others print a month and year, or say something like “best before 6 months from manufacture”. In that case, count forward from the manufacturing or packing date.</p>

          <h3>Why the difference matters</h3>
          <p>“Use by” is about safety, so treat it as a firm cut-off. “Best before” is mainly about quality — taste, texture and smell. Either way, if a pack is swollen, damaged, leaking or smells wrong, don't use it, whatever the date says.</p>

          <h2 id="check">The 30-second label check before you buy</h2>
          <ol class="steps">
            <li><strong>Find the date.</strong> Look for “use by”, “expiry” or “best before” — often on the top, bottom or back seam of the pack.</li>
            <li><strong>Compare it with how fast you'll use it.</strong> A large pack that expires next week is no bargain if your family needs a month to finish it.</li>
            <li><strong>Check the pack itself.</strong> No tears, swelling, dents in tins, or broken seals.</li>
            <li><strong>Read the storage line.</strong> “Store in a cool, dry place” or “refrigerate after opening” changes how long it lasts at home.</li>
            <li><strong>Check the veg / non-veg mark</strong> if it matters to your family (see below).</li>
          </ol>

          <h2 id="other">Other things printed on the label</h2>
          <ul>
            <li><strong>Veg and non-veg symbols.</strong> A green circle inside a green square marks vegetarian food. A brown triangle inside a brown square marks non-vegetarian food.</li>
            <li><strong>FSSAI logo and licence number.</strong> Shows the food business is licensed or registered with the Food Safety and Standards Authority of India.</li>
            <li><strong>MRP.</strong> The maximum retail price, inclusive of all taxes.</li>
            <li><strong>Net quantity.</strong> Weight or volume of the contents.</li>
            <li><strong>Ingredients and allergen information.</strong> Listed in descending order of quantity; check carefully if anyone at home has an allergy.</li>
            <li><strong>Nutrition information.</strong> Energy, protein, fat, sugar and so on, usually per 100 g.</li>
            <li><strong>Manufacturer details and customer care.</strong> Who made it and whom to contact with a complaint.</li>
          </ul>
          <p>Labelling rules are set by FSSAI and the Legal Metrology department, and they are updated from time to time. For the official, current requirements, refer to the <a href="https://www.fssai.gov.in/" rel="noopener" target="_blank">FSSAI website</a>.</p>

          <h2 id="home">Keeping track of dates at home</h2>
          <ul>
            <li>When you move food from a pack into a dabba, cut out the date panel and keep it in or on the container, or write the date on a strip of tape.</li>
            <li>Put new packs <em>behind</em> older ones on the shelf so the oldest gets used first.</li>
            <li>Do a quick date check of the pantry when you prepare your <a href="/guides/monthly-grocery-checklist/">monthly grocery list</a>.</li>
            <li>Store staples properly so they last until their date — see <a href="/guides/how-to-store-rice-atta-dal/">how to store rice, atta and dal</a>.</li>
          </ul>
          <p>If you ever find a short-dated or damaged pack at our store in Ekta Nagar, please tell us at the counter or <a href="/contact/">contact us</a> — we would much rather know.</p>`;

page.body = articleBody(page, {
  intro,
  content,
  related: [{ href: "/general-store-in-dhawas-jaipur/", title: "General store in Dhawas", text: "Household and personal-care essentials too." }],
});

module.exports = page;
