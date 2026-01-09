# Guía de Despliegue - learnthebiblecoloring.com

## Opción 1: Vercel (Recomendado - Más fácil)

### Pasos:

1. **Instala Vercel CLI** (opcional, también puedes usar la interfaz web):
   ```bash
   bun add -g vercel
   ```

2. **Inicia sesión en Vercel**:
   ```bash
   vercel login
   ```

3. **Despliega el proyecto**:
   ```bash
   cd lovable-clone
   vercel
   ```
   
   O usa la interfaz web:
   - Ve a [vercel.com](https://vercel.com)
   - Conecta tu repositorio de GitHub/GitLab
   - Importa el proyecto
   - Vercel detectará automáticamente la configuración

4. **Configura tu dominio**:
   - En el dashboard de Vercel, ve a tu proyecto
   - Settings → Domains
   - Agrega `learnthebiblecoloring.com` y `www.learnthebiblecoloring.com`
   - Sigue las instrucciones para configurar los DNS

### Configuración DNS para Vercel:
- Tipo: `CNAME`
- Nombre: `@` o `www`
- Valor: `cname.vercel-dns.com`

---

## Opción 2: Netlify

### Pasos:

1. **Instala Netlify CLI** (opcional):
   ```bash
   bun add -g netlify-cli
   ```

2. **Inicia sesión**:
   ```bash
   netlify login
   ```

3. **Despliega**:
   ```bash
   cd lovable-clone
   netlify deploy --prod
   ```

   O usa la interfaz web:
   - Ve a [netlify.com](https://netlify.com)
   - Arrastra la carpeta `dist` después de hacer build
   - O conecta tu repositorio

4. **Configura el dominio**:
   - Site settings → Domain management
   - Agrega tu dominio personalizado
   - Configura los DNS según las instrucciones

### Configuración DNS para Netlify:
- Tipo: `A` o `CNAME`
- Sigue las instrucciones específicas que Netlify te proporcione

---

## Opción 3: Despliegue Manual (Servidor propio)

### Pasos:

1. **Genera el build de producción**:
   ```bash
   cd lovable-clone
   bun run build
   ```

2. **La carpeta `dist` contiene todos los archivos estáticos**

3. **Sube el contenido de `dist` a tu servidor**:
   - Usa FTP, SFTP, o el método que prefieras
   - Asegúrate de que el servidor sirva `index.html` para todas las rutas (SPA)

4. **Configura tu servidor web** (Nginx ejemplo):
   ```nginx
   server {
       listen 80;
       server_name learnthebiblecoloring.com www.learnthebiblecoloring.com;
       
       root /ruta/a/tu/dist;
       index index.html;
       
       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```

---

## Verificar el Build Localmente

Antes de desplegar, verifica que todo funciona:

```bash
cd lovable-clone
bun run build
bun run preview
```

Esto generará el build y lo servirá en `http://localhost:4173` para que puedas probarlo.

---

## Notas Importantes

- ✅ El archivo `vercel.json` ya está configurado para Vercel
- ✅ El archivo `netlify.toml` ya está configurado para Netlify
- ✅ Las rutas SPA están configuradas (todas las rutas redirigen a index.html)
- ✅ Los meta tags están actualizados con tu dominio

## SSL/HTTPS

Tanto Vercel como Netlify proporcionan SSL automático. Si usas un servidor propio, necesitarás configurar Let's Encrypt o similar.

