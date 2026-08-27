// Waitlist stub: static demo site, no backend — store locally and thank the visitor.
function joinWaitlist(event) {
  event.preventDefault();
  var input = document.getElementById("email");
  var thanks = document.getElementById("thanks");
  try {
    var list = JSON.parse(localStorage.getItem("bb_waitlist") || "[]");
    if (input.value && list.indexOf(input.value) === -1) {
      list.push(input.value);
      localStorage.setItem("bb_waitlist", JSON.stringify(list));
    }
  } catch (e) {
    // Storage unavailable (private mode) — still thank them.
  }
  input.value = "";
  thanks.hidden = false;
  return false;
}
