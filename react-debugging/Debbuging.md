🔧 Debugging Report
1. Tools Used

React Developer Tools (Chrome Extension)

Browser Console

VS Code Editor

2. Steps Taken

Set up the sample React application and ran it in the browser.

Opened React Developer Tools → Components tab.

Observed that the Profile component was receiving the name prop correctly, but the age prop was showing as undefined.

Saw that user.profession was also undefined because it was not in the state object.

Clicked the “Increase” button to test the counter.

State value for count in DevTools did not change (stuck at 0).

Console did not show errors, but logic was incorrect.

Returned to VS Code, opened App.js, and located the issues in code.

3. Issues Found & Fixes

Bug 1: Counter did not increment

Cause: Used setCount(count) instead of incrementing.

Fix: Changed code to:

<button onClick={() => setCount(count + 1)}>Increase</button>


Bug 2: Missing age prop

Cause: Profile component expected both name and age, but only name was passed.

Fix: Added age field to the user state and passed it as a prop:

const [user, setUser] = useState({ name: "Ada Lovelace", age: 36 });
<Profile name={user.name} age={user.age} />


Bug 3: Profession undefined

Cause: profession was missing in the user object.

Fix: Added profession to the state object:

const [user, setUser] = useState({
  name: "Ada Lovelace",
  age: 36,
  profession: "Mathematician"
});

4. Verification After Fixes

Counter now increments correctly when the button is clicked.

Profile component displays both name and age.

Profession is displayed without showing undefined.

Verified in React DevTools that state and props are being passed and updated correctly.

No errors appear in the browser console.