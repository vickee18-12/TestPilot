
const LOG_LEVELS = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3
};

const configuredLevel = (process.env.LOG_LEVEL || 'info').toLowerCase();

const currentLevel = Object.hasOwn(LOG_LEVELS, configuredLevel)
  ? LOG_LEVELS[configuredLevel]
  : LOG_LEVELS.info;

function log(level, ...messages) {
  if (LOG_LEVELS[level] < currentLevel) {
    return;
  }

  const timestamp = new Date().toISOString();
  const prefix = `[${timestamp}] [${level.toUpperCase()}]`;

  if (level === 'error') {
    console.error(prefix, ...messages);
  } else if (level === 'warn') {
    console.warn(prefix, ...messages);
  } else {
    console.log(prefix, ...messages);
  }
}

module.exports = {
  debug: (...messages) => log('debug', ...messages),
  info: (...messages) => log('info', ...messages),
  warn: (...messages) => log('warn', ...messages),
  error: (...messages) => log('error', ...messages)
};
