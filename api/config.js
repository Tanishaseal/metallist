export default function handler(req, res) {
  // If IS_WEBSITE_ACTIVE is strictly 'false', we return false. Otherwise, true.
  const isActive = process.env.IS_WEBSITE_ACTIVE !== 'false';
  res.status(200).json({ IS_WEBSITE_ACTIVE: isActive });
}
