# Markdown Note-taking App

## Endpoints

- Post /notes                      -> Add note
- GET /notes                       -> Get all list of all notes
- GET /notes/{id}?format=html      -> Get note by id in html format
- GET /notes/{id}?format=markdown  -> Get note by id in markdown format
- GET /                            -> Return index.html

## How to use it

### Prerequisites

Have Docker installed. You can verify if you have docker installed, running `docker --version`. If you don't have it installed, please go to this site: [Install docker](https://docs.docker.com/engine/install/)

### Running

If you want to run it, open a terminal in this site and run this

```
docker build --tag <some-name>
docker run --rm -p 3000:3000 -v ./uploads:/app/uploads <some-name>
```

And visit [localhost](http://localhost:3000)