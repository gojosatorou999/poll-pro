import './style.css';

// --- State Management ---
let state = {
  currentPoll: JSON.parse(localStorage.getItem('pollData')) || null,
  voted: JSON.parse(localStorage.getItem('userVoted')) || false,
  userId: localStorage.getItem('userId') || 'user_' + Math.random().toString(36).substr(2, 9),
};

// Ensure userId is saved
localStorage.setItem('userId', state.userId);

// --- DOM Elements ---
const views = {
  create: document.getElementById('create-poll-view'),
  vote: document.getElementById('voting-view'),
  results: document.getElementById('results-view'),
};

const elements = {
  // Create Poll elements
  pollQuestion: document.getElementById('poll-question'),
  optionsContainer: document.getElementById('options-container'),
  addOptionBtn: document.getElementById('add-option-btn'),
  createPollBtn: document.getElementById('create-poll-btn'),

  // Voting elements
  voteQuestion: document.getElementById('view-question-text'),
  pollOptionsList: document.getElementById('poll-options-list'),
  pollForm: document.getElementById('poll-form'),
  showResultsBtn: document.getElementById('show-results-btn'),

  // Results elements
  resultsQuestion: document.getElementById('results-question-text'),
  resultsOptionsList: document.getElementById('results-options-list'),
  totalVoteCount: document.getElementById('total-vote-count'),
  resetBtn: document.getElementById('reset-btn'),
};

// --- View Transitions ---
function showView(viewName) {
  Object.values(views).forEach(v => v.classList.add('hidden'));
  views[viewName].classList.remove('hidden');
}

// --- Poll Creation Logic ---
let creationOptions = ['', '']; // Start with two empty options

function renderCreationOptions() {
  elements.optionsContainer.innerHTML = '';
  creationOptions.forEach((option, index) => {
    const div = document.createElement('div');
    div.className = 'option-input-item';
    
    div.innerHTML = `
      <input type="text" placeholder="Option ${index + 1}" value="${option}" style="flex: 1" data-index="${index}" />
      ${creationOptions.length > 2 ? `<button class="remove-btn" data-index="${index}">&times;</button>` : ''}
    `;
    
    const input = div.querySelector('input');
    input.addEventListener('input', (e) => {
      creationOptions[index] = e.target.value;
    });

    const removeBtn = div.querySelector('.remove-btn');
    if (removeBtn) {
      removeBtn.addEventListener('click', () => {
        creationOptions.splice(index, 1);
        renderCreationOptions();
      });
    }

    elements.optionsContainer.appendChild(div);
  });
}

elements.addOptionBtn.addEventListener('click', () => {
  creationOptions.push('');
  renderCreationOptions();
});

elements.createPollBtn.addEventListener('click', () => {
  const question = elements.pollQuestion.value.trim();
  const validOptions = creationOptions.filter(o => o.trim() !== '');

  if (!question) return alert('Please enter a poll question.');
  if (validOptions.length < 2) return alert('Please enter at least two options.');

  const newPoll = {
    question,
    options: validOptions.map((text, id) => ({ id, text, votes: 0 })),
    totalVotes: 0,
    votesBy: [] // Simulation for duplicate prevention
  };

  state.currentPoll = newPoll;
  state.voted = false;
  localStorage.setItem('pollData', JSON.stringify(newPoll));
  localStorage.setItem('userVoted', JSON.stringify(false));
  
  initPollView();
});

// --- Voting Logic ---
function initPollView() {
  if (!state.currentPoll) {
    showView('create');
    return;
  }

  // If already voted, skip to results
  if (state.voted) {
    initResultsView();
    return;
  }

  elements.voteQuestion.innerText = state.currentPoll.question;
  elements.pollOptionsList.innerHTML = '';

  state.currentPoll.options.forEach(option => {
    const div = document.createElement('div');
    div.className = 'poll-option';
    div.innerHTML = `
      <label>
        <input type="radio" name="poll" value="${option.id}" required />
        <div class="option-label">
          <span>${option.text}</span>
        </div>
      </label>
    `;
    elements.pollOptionsList.appendChild(div);
  });

  showView('vote');
}

elements.pollForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const selectedOptionId = parseInt(new FormData(e.target).get('poll'));
  
  if (isNaN(selectedOptionId)) return;

  // Simulate server-side check for duplicate
  if (state.currentPoll.votesBy.includes(state.userId)) {
    alert('Wait, you have already voted! (Simulation)');
    state.voted = true;
    localStorage.setItem('userVoted', JSON.stringify(true));
    initResultsView();
    return;
  }

  // Record vote
  state.currentPoll.options[selectedOptionId].votes += 1;
  state.currentPoll.totalVotes += 1;
  state.currentPoll.votesBy.push(state.userId);
  state.voted = true;

  // Persist
  localStorage.setItem('pollData', JSON.stringify(state.currentPoll));
  localStorage.setItem('userVoted', JSON.stringify(true));

  initResultsView();
});

elements.showResultsBtn.addEventListener('click', () => {
  initResultsView();
});

// --- Results Logic ---
function initResultsView() {
  const { currentPoll } = state;
  elements.resultsQuestion.innerText = currentPoll.question;
  elements.totalVoteCount.innerText = currentPoll.totalVotes;
  elements.resultsOptionsList.innerHTML = '';

  currentPoll.options.forEach(option => {
    const percentage = currentPoll.totalVotes === 0 ? 0 : Math.round((option.votes / currentPoll.totalVotes) * 100);
    
    const div = document.createElement('div');
    div.className = 'poll-option'; // Use same styling but different behavior
    div.innerHTML = `
      <div class="option-label" style="cursor: default;">
        <div class="progress-bar" style="width: ${percentage}%"></div>
        <span>${option.text}</span>
        <span class="vote-count">
          <span class="percentage">${percentage}%</span>
          (${option.votes} votes)
        </span>
      </div>
    `;
    elements.resultsOptionsList.appendChild(div);
  });

  showView('results');
}

elements.resetBtn.addEventListener('click', () => {
  if (confirm('Are you sure you want to create a new poll? All current votes will be cleared.')) {
    localStorage.removeItem('pollData');
    localStorage.removeItem('userVoted');
    state.currentPoll = null;
    state.voted = false;
    creationOptions = ['', ''];
    elements.pollQuestion.value = '';
    renderCreationOptions();
    showView('create');
  }
});

// --- INITIALIZE ---
function init() {
  if (state.currentPoll) {
    if (state.voted) {
      initResultsView();
    } else {
      initPollView();
    }
  } else {
    renderCreationOptions();
    showView('create');
  }
}

init();
