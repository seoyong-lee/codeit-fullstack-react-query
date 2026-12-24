/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  // npm run dev를 실행할 때 AGENTS.md 파일이 자동으로 만들어지지 않게 합니다
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
