import {
  FaArchive,
  FaAws,
  FaBolt,
  FaBroadcastTower,
  FaChessKnight,
  FaClipboardCheck,
  FaCodeBranch,
  FaCogs,
  FaCommentDots,
  FaCubes,
  FaDatabase,
  FaEye,
  FaFileAlt,
  FaICursor,
  FaInbox,
  FaIndustry,
  FaLayerGroup,
  FaNetworkWired,
  FaPlug,
  FaRobot,
  FaSitemap,
  FaStopwatch,
  FaSyncAlt,
  FaTrain,
  FaUserFriends,
  FaUsers,
  FaVial,
} from 'react-icons/fa';
import { TbBrandReactNative } from 'react-icons/tb';
import {
  SiAngular,
  SiApachekafka,
  SiClaude,
  SiClickhouse,
  SiDocker,
  SiExpress,
  SiFirebase,
  SiGo,
  SiGooglecloud,
  SiGraphql,
  SiIonic,
  SiJavascript,
  SiJenkins,
  SiKubernetes,
  SiModelcontextprotocol,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiOpenai,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiSocket,
  SiTypescript,
} from 'react-icons/si';

const iconMap = {
  // Languages
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  Python: SiPython,
  Go: SiGo,

  // AI & LLMs
  'OpenAI API': SiOpenai,
  Claude: SiClaude,
  Cursor: FaICursor,
  MCP: SiModelcontextprotocol,
  'Prompt Design': FaCommentDots,

  // Backend
  'Node.js': SiNodedotjs,
  NestJS: SiNestjs,
  'Express.js': SiExpress,
  GraphQL: SiGraphql,
  WebSockets: SiSocket,
  'Apache Kafka': SiApachekafka,

  // Frontend & Mobile
  React: SiReact,
  'Next.js': SiNextdotjs,
  Angular: SiAngular,
  'React Native': TbBrandReactNative,
  Ionic: SiIonic,

  // Data
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  Redis: SiRedis,
  Firebase: SiFirebase,

  // Cloud & DevOps
  AWS: FaAws,
  GCP: SiGooglecloud,
  Docker: SiDocker,
  Kubernetes: SiKubernetes,
  Nginx: SiNginx,
  Jenkins: SiJenkins,
  ClickHouse: SiClickhouse,

  // Concepts, practices and patterns
  'SQL': FaDatabase,
  'AGENTS.md': FaFileAlt,
  'Agent Skills': FaRobot,
  'AI-Assisted Code Review': FaCodeBranch,
  'REST': FaPlug,
  'Server-Sent Events': FaBroadcastTower,
  'BullMQ': FaLayerGroup,
  'System Design': FaSitemap,
  'Distributed Systems': FaNetworkWired,
  'Event-Driven Architecture': FaBolt,
  'Multi-Tenant Architecture': FaUsers,
  'Background Job Processing': FaCogs,
  'Real-Time Features': FaStopwatch,
  'Domain-Driven Design': FaCubes,
  'TDD': FaVial,
  'Extreme Programming': FaUserFriends,
  'Railway-Oriented Programming': FaTrain,
  'Specification': FaClipboardCheck,
  'Strategy': FaChessKnight,
  'Observer': FaEye,
  'Factory': FaIndustry,
  'Repository': FaArchive,
  'Outbox': FaInbox,
  'CI/CD': FaSyncAlt,
};

export function SkillIcon({ name, className = 'text-xl' }) {
  const Icon = iconMap[name];
  if (!Icon) return <span className={className} title={name}>⚡</span>;
  return <Icon className={className} />;
}
