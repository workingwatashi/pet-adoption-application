FROM php:8.3-apache

COPY . /var/www/html/

EXPOSE 10000

CMD ["bash", "-lc", "sed -i \"s/^Listen 80$/Listen ${PORT:-10000}/\" /etc/apache2/ports.conf && sed -i \"s/:80>/:${PORT:-10000}>/\" /etc/apache2/sites-available/000-default.conf && apache2-foreground"]
