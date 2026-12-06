/* Keep the stills and captions in step with the native controls. */
(() => {
  const demo = document.querySelector(".lt-demo");
  if (!demo) return;
  const announcement = demo.querySelector("[data-lt-announcement]");
  const selected = name => demo.querySelector('input[name="' + name + '"]:checked').value;
  const selectTake = value => { demo.querySelector('input[name="lt-take"][value="' + value + '"]').checked = true; };
  const saved = { dance: "both", guitar: "first" };
  let previousTopic = selected("lt-topic");
  if (previousTopic === "dance") selectTake("both");

  function update(announce) {
    const topic = selected("lt-topic");
    if (topic !== previousTopic) selectTake(saved[topic]);
    if (topic === "guitar" && selected("lt-take") === "both") selectTake("first");
    const take = selected("lt-take");
    saved[topic] = take;
    previousTopic = topic;
    demo.dataset.view = take;
    demo.dataset.topic = topic;
    for (const node of demo.querySelectorAll("[data-lt-topic], [data-lt-take]")) {
      const show = (!node.dataset.ltTopic || node.dataset.ltTopic === topic)
        && (!node.dataset.ltTake || node.dataset.ltTake === take);
      node.hidden = !show;
      // SVG elements have no native hidden property.
      node.toggleAttribute("hidden", !show);
    }
    for (const figure of demo.querySelectorAll("[data-photo-take]")) {
      figure.hidden = take !== "both" && figure.dataset.photoTake !== take;
    }
    if (announce) {
      const title = demo.querySelector('h3[data-lt-topic="' + topic + '"]').textContent;
      const caption = demo.querySelector('.lt-demo-caption[data-lt-topic="' + topic + '"] [data-lt-take="' + take + '"]').textContent;
      announcement.textContent = title + ". " + caption;
    }
  }
  demo.addEventListener("change", event => {
    if (event.target.matches('input[name="lt-topic"], input[name="lt-take"]')) update(true);
  });
  window.addEventListener("pageshow", () => update(false));
  update(false);
})();
