function handleVote(candidateId) {
  const voterIdInput = document.getElementById("voterId");
  const voterId = voterIdInput.value.trim();

  if (!voterId) {
    showMessage("Please enter your voter ID.", "error");
    return;
  }

  const votedUsers = getVotedUsers();

  if (votedUsers.has(voterId)) {
    showMessage("You have already voted.", "error");
    return;
  }

  const votes = getVotes();
  votes[candidateId] = (votes[candidateId] || 0) + 1;
  saveVotes(votes);

  votedUsers.add(voterId);
  saveVotedUsers(votedUsers);

  voterIdInput.value = "";
  showMessage("Your vote was submitted successfully.", "success");
  renderResults();
}

function handleReset() {
  resetVotingData();
  showMessage("Voting data reset successfully.", "success");
  renderResults();
}

document.addEventListener("DOMContentLoaded", () => {
  renderCandidates(handleVote);
  renderResults();

  const resetBtn = document.getElementById("resetBtn");
  resetBtn.addEventListener("click", handleReset);
});