function showMessage(text, type) {
  const message = document.getElementById("message");
  message.textContent = text;
  message.className = `message ${type}`;
}

function renderCandidates(onVote) {
  const candidateList = document.getElementById("candidateList");
  candidateList.innerHTML = "";

  candidates.forEach((candidate) => {
    const card = document.createElement("div");
    card.className = "candidate";

    card.innerHTML = `
      <div>
        <h3>${candidate.name}</h3>
        <p>${candidate.party}</p>
      </div>
      <button data-id="${candidate.id}">Vote</button>
    `;

    const button = card.querySelector("button");
    button.addEventListener("click", () => onVote(candidate.id));

    candidateList.appendChild(card);
  });
}

function renderResults() {
  const votes = getVotes();
  const resultsList = document.getElementById("resultsList");
  resultsList.innerHTML = "";

  let totalVotes = 0;
  candidates.forEach((candidate) => {
    totalVotes += votes[candidate.id] || 0;
  });

  candidates.forEach((candidate) => {
    const voteCount = votes[candidate.id] || 0;
    const percent = totalVotes > 0 ? ((voteCount / totalVotes) * 100).toFixed(1) : 0;

    const resultItem = document.createElement("div");
    resultItem.className = "result-item";
    resultItem.innerHTML = `
      <strong>${candidate.name}</strong> - ${voteCount} vote(s) (${percent}%)
      <div class="bar">
        <div class="fill" style="width: ${percent}%"></div>
      </div>
    `;

    resultsList.appendChild(resultItem);
  });
}