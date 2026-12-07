# ShopEase / UrbanCart — Tomcat-ready Maven WAR

This is the static HTML/CSS/JavaScript storefront packaged as a Maven WAR so it can be deployed to Apache Tomcat.

## Project structure

```text
ShopEase/
├── pom.xml
├── Jenkinsfile
└── src/
    └── main/
        └── webapp/
            ├── index.html
            ├── style.css
            └── script.js
```

## Build

Run these commands from the folder containing `pom.xml`:

```bash
mvn clean package
```

The deployable file will be:

```text
target/ShopEase.war
```

Do not run Maven from a parent folder that does not contain `pom.xml`.

## Deploy to Tomcat

1. Copy `target/ShopEase.war` into Tomcat's `webapps/` directory.
2. Start/restart Tomcat, or use the Tomcat Manager deployment screen.
3. Open:

```text
http://YOUR_SERVER:8080/ShopEase/
```

If you rename the WAR to `ROOT.war`, it will be served at:

```text
http://YOUR_SERVER:8080/
```

## Common 404 checks

- Confirm the WAR is actually present in Tomcat's `webapps/` directory.
- Confirm Tomcat successfully expanded it to `webapps/ShopEase/`.
- Use the context path `/ShopEase/` (case-sensitive), not just `/`.
- Check Tomcat logs (`logs/catalina.out` or the service logs) for deployment errors.
- Ensure `index.html` is directly under `src/main/webapp/`, not nested inside another folder.
- Make sure the deployed Tomcat instance is the same server/port you are opening.

## Jenkins

The included Jenkinsfile checks the web app files, runs Maven packaging, and archives the WAR. It does not automatically deploy to a server because the target host, credentials, and deployment method were not provided.

In Jenkins, configure a Maven tool installation named `Maven3`, or remove the `tools { maven 'Maven3' }` block if Maven is already available on the agent PATH.

## Notes

- This is a front-end demo. Product catalogue data and INR prices are sample data.
- Product images are loaded from Unsplash, so client browsers need internet access.
- Cart interactions are front-end only; payment processing and order storage are not configured.
