FOR /F "tokens=*" %%i IN ('docker ps -a -q') DO docker stop %%i
docker build --tag note-taking . 
docker run --rm -p 3000:3000 -v ./uploads:/app/uploads note-taking      