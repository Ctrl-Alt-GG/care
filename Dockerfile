FROM nginxinc/nginx-unprivileged:1@sha256:09b0d3eda2aa592d2487f284519419015cab010d7df16cd0fe224b585fc60eb6

LABEL org.opencontainers.image.description="Support and care hub for the Ctrl-Alt-GG LAN community, served as a static Hugo site by nginx."

COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY public/ /usr/share/nginx/html/

EXPOSE 8080
