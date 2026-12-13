export type { Actor, AccessPurpose } from "./validators";
export { assertCanAccessPatient, auditedPatientOperation, requestBreakGlass, recordScopedEvent, listCareProviders, getClinicSettings, readAuditLog, AccessDeniedError } from "./service";
export { listPeople, invitePerson, resendPersonInvitation, revokePersonInvitation, setPersonActive, resetPersonMfa, revokePersonSessions, PersonAdminError } from "./service";
export { invitePatientPortal, resendPatientPortalInvitation, listPortalLinks, listPatientEmails } from "./service";
export { grantWorkflowAccess, listAccessGrants, revokeAccessGrant } from "./service";
export { recordSystemEvent, findPortalContact, describeRequestClinic, describeRequestClinicByCode, describeNotificationClinic, getMyRecordAccess } from "./service";
export { newToken, digest } from "./crypto";
export { readChainIntegrity, verifyChainFully, exportAuditLog } from "./service";
export { beginSignIn, finishSignIn, registerWorkspace, acceptInvitation, describeInvitation } from "./auth";
export { requestPasswordReset, completePasswordReset, confirmEmailVerification, resendOwnVerification, emailVerificationState, restartMfaEnrollment, reissueRecoveryCodes } from "./auth";
export { resolveSession, revokeSession, revokeAllSessions, SESSION_COOKIE } from "./sessions";
export { clientAddress, assertSameOrigin, authCookieOptions, setSessionCookie, authConfigured, allowedAuthOrigins } from "./http";
export { hasFreshTotp } from "./policy";
export { AuthenticationError } from "./errors";
export { loginSchema, registrationSchema, challengeSchema, acceptInvitationSchema, passwordResetSchema, resetRequestSchema } from "./validators";
export { findAccountSummary } from "./repository";

export { assertClinicRole, auditedBillingOperation } from "./service";
