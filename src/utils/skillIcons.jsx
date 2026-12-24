import {
  FaAws,
  FaICursor,
  FaCommentDots,
  FaRobot,
  FaSearch,
  FaMagic,
  FaAddressBook,
  FaBullhorn,
  FaSitemap,
  FaDatabase,
  FaPlug,
  FaUsers,
  FaCubes,
  FaTachometerAlt,
  FaPuzzlePiece,
  FaChessKnight,
  FaTasks,
  FaCodeBranch,
  FaComments,
  FaGlobe,
} from 'react-icons/fa';
import { TbBrandReactNative } from 'react-icons/tb';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiGo,
  SiOpenai,
  SiClaude,
  SiModelcontextprotocol,
  SiAngular,
  SiIonic,
  SiNodedotjs,
  SiNestjs,
  SiExpress,
  SiGraphql,
  SiApachekafka,
  SiSocket,
  SiMongodb,
  SiPostgresql,
  SiRedis,
  SiFirebase,
  SiDocker,
  SiKubernetes,
  SiGooglecloud,
  SiNginx,
  SiJenkins,
  SiN8N,
  SiMake,
  SiZapier,
} from 'react-icons/si';

const iconMap = {
  // Languages
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  Python: SiPython,
  Go: SiGo,

  // AI Engineering
  'AI Agents': FaRobot,
  RAG: FaSearch,
  'Generative AI': FaMagic,
  'OpenAI API': SiOpenai,
  Claude: SiClaude,
  Cursor: FaICursor,
  MCP: SiModelcontextprotocol,
  'Prompt Design': FaCommentDots,

  // Workflow Automation
  n8n: SiN8N,
  'Make.com': SiMake,
  Zapier: SiZapier,
  GoHighLevel: FaBullhorn,
  'CRM Integration': FaAddressBook,

  // Architecture & Design
  'System Architecture': FaSitemap,
  'Database Design': FaDatabase,
  'API Design': FaPlug,
  'Multi-Tenant Systems': FaUsers,
  'Software Modularization': FaCubes,
  'Performance Optimization': FaTachometerAlt,

  // Professional Skills
  'Problem Solving': FaPuzzlePiece,
  'Product Strategy': FaChessKnight,
  'Feature Planning': FaTasks,
  'Code Review': FaCodeBranch,
  'Client Communication': FaComments,
  'Remote Collaboration': FaGlobe,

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
};

export function SkillIcon({ name, className = 'text-xl' }) {
  const Icon = iconMap[name];
  if (!Icon) return <span className={className} title={name}>⚡</span>;
  return <Icon className={className} />;
}
