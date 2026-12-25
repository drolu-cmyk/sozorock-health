export const evidenceDatabaseConfigured = () =>
  Boolean(process.env.EVIDENCE_DATABASE_CLUSTER_ARN && process.env.EVIDENCE_DATABASE_SECRET_ARN);
