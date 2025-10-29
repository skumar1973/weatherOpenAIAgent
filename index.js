import dotenv from 'dotenv/config';
import { Agent, run } from '@openai/agents';
import { tool } from '@openai/agents';
import { z } from 'zod';
import axios from 'axios';

const getWeatherTool = tool({
  name: 'get_weather',
  description: 'Get the weather for a given city',
  parameters: z.object({ city: z.string() }),
  async execute({ city }) {
    console.log(`executing function get_weather for city ${city}`);
    
    const url=`https://wttr.in/${city.toLowerCase()}?format=%C+%t`;

    const result = await axios.get(url, {responseType: 'text'});
    console.log(`result ${result}`);
    return result.data;
  },
});


const weatherAgent = new Agent({
  name: 'Assistant',
  tools:[getWeatherTool],
  instructions: 'You are a helpful assistant in telling the weather details byt using tool calling',
});

const query = 'what is the chatGPT agent?'

const result = await run(
  weatherAgent,
  query,
);

console.log(result.finalOutput);