//Adam Zinnekah -ECE 2310

//Images based on codex agentic coding and test gameplay in Agentic-Programming/images

//Link to Github: https://github.com/azinnekah/Object-Oriented-Programming/tree/main/Agentic-Programming


Prompt examples: 

Tester:


You are the TESTER agent. Read `Agentic-Programming/DEVELOPMENT_DOC.md` and inspect the files in `Agentic-Programming/src/`.

Your task:
1. Create an automated test suite in `Agentic-Programming/src/tests/game.test.js`
2. Test hard failure points:
   - First click is never a mine (run multiple randomized trials).
   - Edge and corner neighbor lookups do not crash.
   - Flood-fill reveals connected empty cells and stops at numbered boundaries.
   - Flagging prevents accidental reveal and updates remaining mine count.
   - Win and loss conditions trigger accurately.
// Dev Results :

<img width="619" height="669" alt="image" src="https://github.com/user-attachments/assets/2488442a-3be8-4540-8383-cdedcbf17287" />

<img width="608" height="693" alt="image" src="https://github.com/user-attachments/assets/448f4136-1841-4562-b29c-d8aa4bb7a854" />

//Eval Results: 
<img width="859" height="718" alt="image" src="https://github.com/user-attachments/assets/5b86daa1-529a-475c-b82d-377f7d6cfad2" />

//Test Results: 
<img width="709" height="598" alt="image" src="https://github.com/user-attachments/assets/b5fbf9cd-0819-418f-a88f-84a80815674a" />

Gameplay Example: 
<img width="1784" height="680" alt="image" src="https://github.com/user-attachments/assets/d0a6f987-c170-470c-92dc-dfaf0ffe4c7f" />
