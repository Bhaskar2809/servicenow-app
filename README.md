# servicenow-app

Simple ServiceNow starter: server-side scripts for a small incident utility, a Scripted REST API and a business rule. The scripts are plain ServiceNow JavaScript, so they work on any instance.

## What's inside
| File | Type in ServiceNow |
|------|--------------------|
| `src/script-includes/HelloIncidentUtil.js` | Script Include (`greet`, `countActiveIncidents`, `recentIncidents`) |
| `src/rest-api/hello_greet.js` | Scripted REST API resource (`GET /greet`) |
| `src/business-rules/default_short_description.js` | Business Rule on Incident (before insert) |
| `src/background-scripts/test_hello_util.js` | Script to run in Scripts - Background for a quick check |

## Get a free instance
Sign up at [developer.servicenow.com](https://developer.servicenow.com) and request a Personal Developer Instance (PDI).

## Set it up on your instance
1. Open **System Applications > Studio** and create a new application (for example "Hello App").
2. **Script Include:** Create Application File > Script Include. Name `HelloIncidentUtil`, Accessible from "All application scopes" (or this scope), and paste in the script.
3. **Scripted REST API:** Create Application File > Scripted REST API. Name "Hello API", API ID `hello`. Add a resource: HTTP method GET, relative path `/greet`, and paste in `hello_greet.js` as the script.
4. **Business Rule:** Create Application File > Business Rule. Table Incident, When "before", Insert checked, Condition `short_description` is empty, and paste in the script.
5. **Test:** open **System Definition > Scripts - Background** (use a non-production instance), paste `test_hello_util.js`, and run it. Then call the API at
   `https://<instance>.service-now.com/api/<your-app-scope>/hello/greet?name=Bhaskar`
   (REST Explorer under System Web Services is the easiest way to try it).

## Keep it in Git
In Studio, use **Source Control > Link to Source Control** to connect the application to this repository so changes sync between the instance and GitHub.
