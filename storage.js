function getVotes() {
  return JSON.parse(localStorage.getItem("votes")) || {};
}

function saveVotes(votes) {
  localStorage.setItem("votes", JSON.stringify(votes));
}

function getVotedUsers() {
  const savedUsers = JSON.parse(localStorage.getItem("votedUsers")) || [];
  return new Set(savedUsers);
}

function saveVotedUsers(votedUsersSet) {
  localStorage.setItem("votedUsers", JSON.stringify([...votedUsersSet]));
}

function resetVotingData() {
  localStorage.removeItem("votes");
  localStorage.removeItem("votedUsers");
}