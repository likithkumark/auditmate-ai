# AuditMate AI

[**Try the audit readiness demo →**](https://likithkumark.github.io/likithkumark/#audit) · [Frontend](frontend/) · [Backend](backend/) · [Documentation](docs/)

AuditMate AI helps small businesses organize audit controls and evidence. The browser demo focuses on one decision a reviewer makes before sign-off. Which controls still need supporting records?

## Try a quarterly review

1. Open the fictional Northstar Studio review. Two of four controls start as implemented.
2. Change **Backup recovery** to **Implemented**. Coverage should move from 50% to 75%, and the restore test should leave the follow-up list.
3. Review the remaining vendor evidence request. Use **Print / PDF** for a snapshot or **Reset samples** to restore the original records.

Coverage measures implementation status only. A reviewer still needs to validate evidence before signing off.

## Demo scope

This [standalone prototype](https://github.com/likithkumark/likithkumark/blob/main/docs/index.html) uses in-memory sample records. It runs independently of the React frontend, backend and any AI service. It does not upload evidence or persist changes.
