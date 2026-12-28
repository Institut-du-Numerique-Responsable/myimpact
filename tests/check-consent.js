// Consentement : aucune requête vers Matomo sans accord, choix conservé, retrait effectif.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "cookie-consent.js"), "utf8");

function visit(cookies, doNotTrack) {
  const jar = new Map(Object.entries(cookies));
  const page = { scripts: [], banner: null, reloads: 0, jar };
  const element = (tag) => ({
    tag, children: [], listeners: {},
    setAttribute() {}, focus() { page.focused = this; },
    appendChild(child) { this.children.push(child); },
    addEventListener(type, listener) { this.listeners[type] = listener; },
    remove() { page.banner = null; }
  });
  const context = {
    navigator: { doNotTrack },
    location: { protocol: "https:", hostname: "myimpact.isit-europe.org", reload() { page.reloads += 1; } },
    document: {
      documentElement: { lang: "fr" },
      head: { appendChild: (script) => page.scripts.push(script.src) },
      body: { firstChild: null, insertBefore: (banner) => { page.banner = banner; } },
      createElement: element,
      addEventListener: (type, listener) => { page.click = listener; },
      get cookie() { return [...jar].map(([name, value]) => `${name}=${value}`).join("; "); },
      set cookie(line) {
        const [pair, ...attributes] = line.split("; ");
        const at = pair.indexOf("=");
        if (attributes.includes("max-age=0")) jar.delete(pair.slice(0, at));
        else jar.set(pair.slice(0, at), pair.slice(at + 1));
        page.attributes = attributes;
      }
    }
  };
  context.window = context;
  vm.runInNewContext(source, context);
  page.press = (label) => page.banner.children.find((child) => child.textContent === label).listeners.click();
  page.manage = () => {
    const button = element("button");
    page.click({ target: { closest: () => button } });
    return button;
  };
  return page;
}

// Première visite : bandeau, aucun script, aucun cookie.
let page = visit({});
assert.ok(page.banner);
assert.equal(page.scripts.length, 0);
assert.equal(page.jar.size, 0);
page.press("Refuser");
assert.equal(page.banner, null);
assert.equal(page.scripts.length, 0);
assert.equal(page.jar.get("tarteaucitron"), "!matomoinr=false");
assert.ok(page.attributes.includes("max-age=31536000") && page.attributes.includes("Secure"));

page = visit({});
page.press("Accepter");
assert.equal(page.scripts.length, 2);
assert.equal(page.jar.get("tarteaucitron"), "!matomoinr=true");

// Choix déjà enregistrés, y compris par tarteaucitron.js ; « wait » n'est pas une réponse.
page = visit({ tarteaucitron: "!matomoinr=false" });
assert.ok(!page.banner && page.scripts.length === 0);
page = visit({ tarteaucitron: "!matomoinr=wait" });
assert.ok(page.banner && page.scripts.length === 0);

// Do Not Track vaut refus.
page = visit({}, "1");
assert.ok(!page.banner && page.scripts.length === 0);
assert.equal(page.jar.get("tarteaucitron"), "!matomoinr=false");

// Accord déjà donné, puis retrait depuis la page cookies.
page = visit({ tarteaucitron: "!matomoinr=true", "_pk_id.6.ab12": "x", "_pk_ses.6.ab12": "1", autre: "1" });
assert.ok(!page.banner && page.scripts.length === 2);
const button = page.manage();
assert.equal(page.focused, page.banner);
page.press("Accepter");
assert.equal(page.focused, button);
assert.equal(page.scripts.length, 2);
page.manage();
page.press("Refuser");
assert.deepEqual([...page.jar.keys()], ["tarteaucitron", "autre"]);
assert.equal(page.jar.get("tarteaucitron"), "!matomoinr=false");
assert.equal(page.reloads, 1);

console.log("OK : consentement contrôlé");
