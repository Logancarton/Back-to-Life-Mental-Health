const topicList = document.querySelector('.home-topic-list');
const topicControls = document.querySelector('.home-topics-controls');
const topicToggle = document.querySelector('.home-topics-toggle');
const [previousTopic, nextTopic] = topicControls.querySelectorAll('button');
let collapsedOffset = 0;

function updateTopicControls() {
  const maxOffset = topicList.scrollWidth - topicList.clientWidth;
  topicControls.hidden = topicList.classList.contains('is-expanded') || maxOffset <= 1;
  previousTopic.setAttribute('aria-disabled', topicList.scrollLeft <= 1);
  nextTopic.setAttribute('aria-disabled', topicList.scrollLeft >= maxOffset - 1);
}

topicToggle.addEventListener('click', () => {
  const expanding = topicToggle.getAttribute('aria-expanded') === 'false';
  if (expanding) collapsedOffset = topicList.scrollLeft;
  topicList.classList.toggle('is-expanded', expanding);
  topicToggle.setAttribute('aria-expanded', String(expanding));
  topicToggle.textContent = expanding ? 'Show fewer topics' : 'View all topics';
  if (!expanding) topicList.scrollLeft = collapsedOffset;
  updateTopicControls();
});
topicToggle.hidden = false;

for (const button of [previousTopic, nextTopic]) {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-disabled') === 'true') return;
    const [firstCard, secondCard] = topicList.children;
    const cardSpacing = secondCard.offsetLeft - firstCard.offsetLeft;
    const targetOffset = topicList.scrollLeft + cardSpacing * Number(button.dataset.topicsStep);
    topicList.scrollLeft = targetOffset;
    updateTopicControls();
  });
}

topicList.addEventListener('scroll', updateTopicControls, { passive: true });
new ResizeObserver(updateTopicControls).observe(topicList);
updateTopicControls();
