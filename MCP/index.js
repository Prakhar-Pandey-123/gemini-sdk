import {McpServer} from "@modelcontextprotocol/sdk/server/mcp.js"

import {StdioServerTransport} from "@modelcontextprotocol/sdk/server/stdio.js"

import {z} from "zod"

// creating mcp server
const server=new McpServer({
    name:"weather-mcp-server",
    version:"1.0.0"
});

// creating the tool and attach it to mcp server

server.registerTool(
    "get_weather",
    {
        description:"get current weather for a city",
        inputSchema:{
            city:z.string().describe("city name")
        }
    },
    // fn to call when tool is called
    async({city})=>{
        try{
            const res=await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`);
            const data=await res.json();

            const result=data.current_condition[0].temp_C;
            return {
                content:[
                    {
                        type:'text',
                        text:result
                    }
                ]
            }
        }
        catch(e){
            return {
                content:[{
                    type:"text",
                    text:e.message
                }],
            isError:true
            }
        }
    }
)

// running server locally hence using stdio (using command prompt)
const transport =new StdioServerTransport();
// start the server

await server.connect(transport)
