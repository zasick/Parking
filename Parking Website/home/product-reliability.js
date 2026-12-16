const feedbackList = document.getElementById('feedbackList');
const feedbackEntries = [
  {
    quote: '"Make the log in screen more user-friendly"',
    change: 'We added a sign in as a guest mode and added a way to toggle the visibility of your password.'
  },
  {
    quote: '"Make a tutorial to learn how the app works"',
    change: 'We added a full tutorial of the app to help new user navigate the UI.'
  },
  {
    quote: '"Make a menu page" ',
    change: 'We added a menu page help the user get around the app quickly.'
  }
];

function createFeedbackMessage(text, labelText, className) {
  const bubble = document.createElement('div');
  bubble.className = `feedback-bubble ${className}`;

  const speaker = document.createElement('span');
  speaker.className = 'feedback-speaker';
  speaker.textContent = labelText;

  const message = document.createElement('p');
  message.className = 'feedback-message';
  message.textContent = text;

  bubble.append(speaker, message);
  return bubble;
}

function renderFeedbackEntries() {
  feedbackList.replaceChildren(...feedbackEntries.map((entry, index) => {
    const card = document.createElement('article');
    card.className = 'feedback-entry';
    const entryNumber = String(index + 1).padStart(2, '0');
    card.setAttribute('aria-label', `Feedback entry ${entryNumber}`);

    const thread = document.createElement('div');
    thread.className = 'feedback-thread';
    thread.append(
      createFeedbackMessage(entry.quote, `Survey feedback ${entryNumber}`, 'quote-bubble'),
      createFeedbackMessage(entry.change, `Action taken ${entryNumber}`, 'change-bubble')
    );

    card.append(thread);
    return card;
  }));
}

renderFeedbackEntries();
