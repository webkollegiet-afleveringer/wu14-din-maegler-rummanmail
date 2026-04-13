const HOMES_API_URL = 'https://dinmaegler.onrender.com/homes';

const readSingleImageUrl = (image) => {
  if (!image) return '';
  if (typeof image === 'string') return image;
  return image.url || '';
};

const readImageUrl = (images) => {
  if (!Array.isArray(images) || images.length === 0) return '';
  return readSingleImageUrl(images[0]);
};

const readGalleryUrls = (images) => {
  if (!Array.isArray(images)) return [];
  return images.map(readSingleImageUrl).filter(Boolean);
};

const normalizeAgent = (agent = {}) => ({
  id: agent.id || '',
  name: agent.name || 'Ukendt mægler',
  title: agent.title || 'Ejendomsmægler',
  phone: agent.phone || '',
  email: agent.email || '',
  imageUrl: readSingleImageUrl(agent.image),
  description: agent.description || '',
});

const normalizeHome = (home) => ({
  id: home.id || '',
  address: home.adress1 || '',
  address2: home.adress2 || '',
  city: home.postalcode ? `${home.postalcode} ${home.city}` : home.city || '',
  type: home.type || '',
  livingspace: home.livingspace || 0,
  lotsize: home.lotsize || 0,
  rooms: home.rooms || 0,
  floors: home.floors || 1,
  price: home.price || 0,
  imageUrl: readImageUrl(home.images),
  energylabel: home.energylabel || '',
});

const normalizeHomeDetails = (home) => ({
  ...normalizeHome(home),
  gross: home.gross || 0,
  payment: home.payment || 0,
  cost: home.cost || 0,
  netto: home.netto || 0,
  basementsize: home.basementsize || 0,
  description: home.description || '',
  built: home.built || '',
  remodel: home.remodel || '',
  lat: home.lat || '',
  long: home.long || '',
  floorplanUrl: readSingleImageUrl(home.floorplan),
  images: readGalleryUrls(home.images),
  agent: normalizeAgent(home.agent),
});

export const fetchHomes = async () => {
  const response = await fetch(HOMES_API_URL);

  if (!response.ok) {
    throw new Error('Kunne ikke hente boliger');
  }

  const payload = await response.json();

  if (!Array.isArray(payload)) return [];

  return payload.map(normalizeHome);
};

export const fetchHomeById = async (id) => {
  const response = await fetch(`${HOMES_API_URL}/${id}`);

  if (!response.ok) {
    throw new Error('Kunne ikke hente boligdetaljer');
  }

  const payload = await response.json();
  return normalizeHomeDetails(payload);
};
