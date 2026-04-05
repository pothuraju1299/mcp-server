import axios from 'axios';

const JOKE_API_URL = 'https://official-joke-api.appspot.com/random_joke';

export interface JokeData {
  id: number;
  type: string;
  setup: string;
  punchline: string;
}

/**
 * Fetch a random joke from the Official Joke API (no API key required)
 */
export async function getRandomJoke(): Promise<JokeData> {
  console.log(`  🔗 Fetching joke from: ${JOKE_API_URL}`);
  const response = await axios.get<JokeData>(JOKE_API_URL);
  console.log(`  📊 Joke fetched: [${response.data.type}] ${response.data.setup}`);
  return response.data;
}

