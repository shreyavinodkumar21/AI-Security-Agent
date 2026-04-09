# AI Security & Code Quality Agent

## Overview
This project features a custom-engineered GitHub Copilot Agent (`security-expert`) designed to automate security audits and code remediation. It specializes in identifying OWASP Top 10 vulnerabilities across Python and JavaScript codebases.

## Key Features
- **Automated Remediation:** Proposes and applies fixes for SQL Injection, XSS, and Path Traversal.
- **Global Context:** Utilizes `#codebase` and `#file` to perform cross-file security correlation.
- **Interactive Consent:** Implements a "Human-in-the-loop" flow where the agent asks for permission before modifying source code.

## Repository Structure
- `.github/prompts/`: Logic for the Security Agent.
- `vulnerable_app.py`: Python test case for SQL Injection and Secret Management.
- `server_test.js`: Node.js test case for Path Traversal and XSS.
- `insecure_script.js`: Frontend JS test case for DOM-based XSS.

## How to Use
1. Open this repository in VS Code.
2. Open **Copilot Edits** (`Ctrl + Shift + I`).
3. Add the files you wish to audit to the "Working Set."
4. Run the command: `/security-expert`.
5. Review the generated table and click **Apply** to secure the code.

## How To Compare
## Comparison Guide
To see the agent's work in action, run a diff between the two folders:
diff -r test-suite/vulnerable test-suite/secure

## Developer
**Shreya**

*Aspiring AI Engineer | Final Year Student*
