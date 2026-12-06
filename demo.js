/* Native radios and CSS handle display. Script adds spoken descriptions and
   also updates visibility in browsers that cannot evaluate relational selectors. */
(() => {
  const demo = document.querySelector(".lt-demo");
  if (!demo) return;
  const announcement = demo.querySelector("[data-lt-announcement]");
  function update(announce) {
    const topic = demo.querySelector('input[name="lt-topic"]:checked').value;
    const take = demo.querySelector('input[name="lt-take"]:checked').value;
    for (const node of demo.querySelectorAll("[data-lt-topic], [data-lt-take]")) {
      const value = node.hasAttribute("data-lt-topic") ? topic : take;
      node.toggleAttribute("hidden", (node.dataset.ltTopic || node.dataset.ltTake) !== value);
    }
    if (announce) {
      const title = demo.querySelector('h3[data-lt-topic="' + topic + '"]').textContent;
      const caption = demo.querySelector('.lt-demo-caption[data-lt-topic="' + topic + '"] [data-lt-take="' + take + '"]').textContent;
      announcement.textContent = title + ". " + caption;
    }
  }
  demo.addEventListener("change", () => update(true));
  window.addEventListener("pageshow", () => update(false));
  update(false);
})();
