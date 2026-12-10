# Integration brief
| Runtime | Implemented pilot interface | Evidence available |
|---|---|---|
| Amazon Bedrock | Customer-side permissions controller | Dedicated role boundary observation, approved profile change and IAM readback |
| Existing Python agents | Customer-side tool dispatcher | Approved tool profiles, local enforcement and active profile readback |
| OpenAI Agents SDK | Python runner hooks | Start, handoff, failure, completion, selected result |
| LangChain and LangGraph | Async runnable wrapper | Run boundaries, failure and selected result |
| Google ADK | Async event stream wrapper | Run boundaries, provider error and selected final summary |
| Claude Code | SubagentStart and SubagentStop hooks | Subagent identity and lifecycle |
| Custom workers | Authenticated JSON events and assignment polling | Claimed work, reported progress, blockers and results |

These are implementation targets with code in the private application. Live compatibility testing is pending. None of these integrations automatically discovers every agent in a vendor account. Microsoft Copilot Studio and OpenTelemetry are research priorities.

[OpenAI lifecycle](https://openai.github.io/openai-agents-python/ref/lifecycle/) · [Google ADK](https://google.github.io/adk-docs/) · [Anthropic hooks](https://code.claude.com/docs/en/hooks)

