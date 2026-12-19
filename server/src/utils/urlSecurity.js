
const dns = require('node:dns').promises;
const ipaddr = require('ipaddr.js');

const isPublicIp = (address) => {
  try {
    const parsed = ipaddr.process(address);
    return parsed.range() === 'unicast';
  } catch {
    return false;
  }
};

const validateMonitorUrl = async (value) => {
  let parsedUrl;

  try {
    parsedUrl = new URL(value);
  } catch {
    throw new Error('Invalid website URL');
  }

  if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
    throw new Error('Only HTTP and HTTPS URLs are allowed');
  }

  const hostname = parsedUrl.hostname.toLowerCase();

  if (
    hostname === 'localhost' ||
    hostname.endsWith('.localhost') ||
    hostname.endsWith('.local')
  ) {
    throw new Error('Local addresses are not allowed');
  }

  // Check direct IP addresses.
  try {
    ipaddr.parse(hostname);

    if (!isPublicIp(hostname)) {
      throw new Error('Private or reserved IP addresses are not allowed');
    }

    return true;
  } catch (error) {
    if (error.message === 'Private or reserved IP addresses are not allowed') {
      throw error;
    }
    // Not an IP literal, so continue with DNS lookup.
  }

  // Resolve hostnames and reject private or reserved destinations.
  const addresses = await dns.lookup(hostname, { all: true });

  if (
    addresses.length === 0 ||
    addresses.some(({ address }) => !isPublicIp(address))
  ) {
    throw new Error('Website resolves to a private or reserved IP address');
  }

  return true;
};

module.exports = { validateMonitorUrl };
