const { articleBody } = require("../lib/article");

const page = {
  path: "/guides/monthly-grocery-checklist/",
  title: "Monthly Grocery Checklist for Indian Households",
  h1Text: "Monthly Grocery Checklist for Indian Households",
  headline: "Monthly Grocery Checklist for Indian Households",
  description:
    "A practical monthly grocery checklist for Indian homes: staples, masale, dairy, snacks, cleaning and personal care — plus how to plan quantities for your family.",
  breadcrumbs: [
    { name: "Home", path: "/" },
    { name: "Guides", path: "/guides/" },
    { name: "Monthly Grocery Checklist", path: "/guides/monthly-grocery-checklist/" },
  ],
  published: "2026-12-16",
  updated: "2026-12-16",
  article: true,
};

const intro = `
          <p class="lead answer">A monthly grocery checklist is a list of everything your household buys once a month, grouped by category — staples, masale, dairy, snacks, cleaning and personal care — so you can check what's running low before you shop. Using the same list every month saves extra trips, avoids overbuying and makes it easier to keep a household budget.</p>
          <nav class="toc" aria-label="In this guide">
            <p class="toc__title">In this guide</p>
            <ol>
              <li><a href="#checklist">The monthly checklist</a></li>
              <li><a href="#quantities">How to work out quantities for your family</a></li>
              <li><a href="#steps">How to prepare your monthly list in 5 steps</a></li>
              <li><a href="#mistakes">Common mistakes to avoid</a></li>
            </ol>
          </nav>`;

const content = `
          <h2 id="checklist">The monthly grocery checklist</h2>
          <p>Copy this into your phone's notes app or print it and stick it on the fridge. Tick items off as you check your kitchen.</p>

          <h3>1. Staples (anaj and dal)</h3>
          <ul>
            <li>Wheat atta</li>
            <li>Rice — daily-use and any special variety you cook</li>
            <li>Dals — toor/arhar, moong, masoor, chana, urad, as your family eats them</li>
            <li>Besan, suji (rava), poha, maida if you use them</li>
            <li>Whole pulses — rajma, chole, kala chana</li>
          </ul>

          <h3>2. Cooking basics</h3>
          <ul>
            <li>Cooking oil and ghee</li>
            <li>Sugar and jaggery (gur)</li>
            <li>Salt — table salt and rock salt if you use it</li>
            <li>Tea leaves and coffee</li>
          </ul>

          <h3>3. Masale</h3>
          <ul>
            <li>Haldi, lal mirch, dhania powder, garam masala</li>
            <li>Jeera, rai (mustard seeds), methi seeds, hing</li>
            <li>Whole spices — elaichi, laung, dalchini, kali mirch, tej patta</li>
            <li>Any ready masalas your family likes (chhole, sambar, pav bhaji, chaat)</li>
          </ul>

          <h3>4. Breakfast and snacks</h3>
          <ul>
            <li>Biscuits and rusks</li>
            <li>Namkeen and chips</li>
            <li>Breakfast cereals, oats or vermicelli</li>
            <li>Pickles, papad, sauces and jams</li>
          </ul>

          <h3>5. Cleaning and laundry</h3>
          <ul>
            <li>Washing powder or liquid detergent</li>
            <li>Dishwash bar or liquid, and scrubbers</li>
            <li>Floor cleaner and toilet cleaner</li>
            <li>Garbage bags</li>
          </ul>

          <h3>6. Personal care</h3>
          <ul>
            <li>Bathing soap and handwash</li>
            <li>Shampoo and hair oil</li>
            <li>Toothpaste and toothbrushes</li>
            <li>Sanitary products and shaving needs</li>
          </ul>

          <h3>7. Household and others</h3>
          <ul>
            <li>Matchboxes or lighter, agarbatti and diya batti for pooja</li>
            <li>Batteries and bulbs</li>
            <li>Baby-care items, if you have a little one</li>
            <li>Stationery for school-going children</li>
          </ul>
          <p>Dairy, bread, fruit and vegetables are usually bought fresh every day or two, so keep them on a separate <a href="/daily-needs-store-dhawas/">daily needs list</a> rather than the monthly one.</p>

          <h2 id="quantities">How to work out quantities for your family</h2>
          <p>Every family eats differently, so a generic “10 kg of this, 2 kg of that” list rarely fits. A more reliable method is to measure your own usage for one month:</p>
          <ol>
            <li>When you open a new pack of a staple, write the date on it with a marker.</li>
            <li>When it runs out, note how many days it lasted.</li>
            <li>Divide 30 by that number to see how many packs you need each month.</li>
          </ol>
          <p>For example, if a pack of atta lasts your family 15 days, you need two packs a month. After one month of noting dates, your checklist will have quantities that suit your household — not someone else's.</p>
          <div class="table-wrap">
            <table>
              <caption>Example: turning “days it lasted” into a monthly quantity</caption>
              <thead><tr><th scope="col">Pack lasted</th><th scope="col">Packs needed per month</th></tr></thead>
              <tbody>
                <tr><th scope="row">30 days</th><td>1</td></tr>
                <tr><th scope="row">15 days</th><td>2</td></tr>
                <tr><th scope="row">10 days</th><td>3</td></tr>
                <tr><th scope="row">7 days</th><td>4 (about one a week)</td></tr>
              </tbody>
            </table>
          </div>

          <h2 id="steps">How to prepare your monthly grocery list in 5 steps</h2>
          <ol class="steps">
            <li><strong>Check the kitchen first.</strong> Open every dabba and shelf. Note what is empty, low, or still full.</li>
            <li><strong>Plan the month's special meals.</strong> Festivals, guests, birthdays and fasts all change what you need.</li>
            <li><strong>Mark quantities.</strong> Use the “days it lasted” method above.</li>
            <li><strong>Group the list by category.</strong> It makes shopping faster and you won't miss a section.</li>
            <li><strong>Check stock before you go.</strong> For a specific brand or a large quantity, call your local store first. At Avantika General Store in Dhawas you can <a href="/contact/">call or WhatsApp</a> before you visit.</li>
          </ol>

          <h2 id="mistakes">Common mistakes to avoid</h2>
          <ul>
            <li><strong>Buying too much of perishable items.</strong> Atta and some flours keep for a limited time, especially in humid weather. See <a href="/guides/how-to-store-rice-atta-dal/">how to store rice, atta and dal</a>.</li>
            <li><strong>Not checking dates.</strong> Look at the use-by or best-before date before you buy, especially on offers. Here's <a href="/guides/how-to-read-expiry-dates/">how to read Indian food labels</a>.</li>
            <li><strong>Forgetting non-food items.</strong> Toothpaste and detergent are the items most often missed — that's why they're on the checklist.</li>
            <li><strong>Mixing new stock on top of old.</strong> Use up the older pack first, then refill the container.</li>
          </ul>`;

page.body = articleBody(page, {
  intro,
  content,
  related: [{ href: "/grocery-store-in-dhawas-jaipur/", title: "Grocery store in Dhawas", text: "Pick up your monthly staples in Ekta Nagar." }],
});

module.exports = page;
