const AGENTS_API_URL = 'https://dinmaegler.onrender.com/agents';

const readImageUrl = (image) => {
  if (!image) {
    return '';
  }

  if (typeof image === 'string') {
    return image;
  }

  return image.url || '';
};

const normalizeAgent = (agent) => ({
  id: agent.id,
  name: agent.name || 'Ukendt mægler',
  title: agent.title || 'Ejendomsmægler',
  email: agent.email || '',
  phone: agent.phone || '',
  imageUrl: readImageUrl(agent.image),
  linkedinUrl: agent.linkedin || '',
  description: agent.description || '',
});

export const fetchAgents = async () => {
  const response = await fetch(AGENTS_API_URL);

  if (!response.ok) {
    throw new Error('Kunne ikke hente mæglere');
  }

  const payload = await response.json();

  if (!Array.isArray(payload)) {
    return [];
  }

  return payload.map(normalizeAgent);
};

export const fetchAgentById = async (id) => {
  const response = await fetch(`${AGENTS_API_URL}/${id}`);

  if (!response.ok) {
    throw new Error('Kunne ikke hente mæglerdetaljer');
  }

  const payload = await response.json();
  return normalizeAgent(payload);
};
