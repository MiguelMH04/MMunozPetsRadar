import { FoundPetDTO } from 'src/core/interfaces/foundPet.interface';
import { envs } from 'src/config/envs';

export function generateFoundPetEmailTemplate(found: FoundPetDTO): string {
  const mapUrl = `https://api.mapbox.com/styles/v1/mapbox/light-v11/static/pin-s-l+000(${found.lon},${found.lat})/${found.lon},${found.lat},13/600x300?access_token=${envs.MAPBOX_TOKEN}`;

  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background-color:#f0f4f8;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
        <tr>
          <td style="background:linear-gradient(135deg,#27ae60,#2ecc71);padding:32px 40px;">
            <h1 style="margin:0;color:#fff;font-size:24px;font-weight:700;">PetRadar — Mascota Encontrada</h1>
          </td>
        </tr>
        <tr>
          <td style="padding:32px 40px 16px;">
            <p style="margin:0;color:#555;font-size:15px;line-height:1.6;">
              Se ha registrado una mascota encontrada en el sistema. Aquí están los detalles:
            </p>
          </td>
        </tr>
        <tr>
          <td style="padding:8px 40px 24px;">
            <h3 style="margin:0 0 12px;color:#27ae60;font-size:13px;text-transform:uppercase;letter-spacing:1px;">Datos de la Mascota</h3>
            <table width="100%" cellpadding="8" style="background:#f7faf7;border-radius:8px;">
              <tr>
                <td style="color:#888;font-size:13px;width:120px;">Especie</td>
                <td style="font-weight:600;color:#222;">${found.species}</td>
              </tr>
              <tr>
                <td style="color:#888;font-size:13px;">Raza</td>
                <td style="font-weight:600;color:#222;">${found.breed ?? 'No identificada'}</td>
              </tr>
              <tr>
                <td style="color:#888;font-size:13px;">Color</td>
                <td style="font-weight:600;color:#222;">${found.color}</td>
              </tr>
              <tr>
                <td style="color:#888;font-size:13px;">Tamaño</td>
                <td style="font-weight:600;color:#222;">${found.size}</td>
              </tr>
              <tr>
                <td style="color:#888;font-size:13px;">Descripción</td>
                <td style="font-weight:600;color:#222;">${found.description}</td>
              </tr>
              <tr>
                <td style="color:#888;font-size:13px;">Dirección</td>
                <td style="font-weight:600;color:#222;">${found.address}</td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:8px 40px 24px;">
            <h3 style="margin:0 0 12px;color:#2980b9;font-size:13px;text-transform:uppercase;letter-spacing:1px;">Contacto de quien la encontró</h3>
            <table width="100%" cellpadding="8" style="background:#f0f7ff;border-radius:8px;">
              <tr>
                <td style="color:#888;font-size:13px;width:120px;">Nombre</td>
                <td style="font-weight:600;color:#222;">${found.finder_name}</td>
              </tr>
              <tr>
                <td style="color:#888;font-size:13px;">Email</td>
                <td style="font-weight:600;color:#222;">${found.finder_email}</td>
              </tr>
              <tr>
                <td style="color:#888;font-size:13px;">Teléfono</td>
                <td style="font-weight:600;color:#222;">${found.finder_phone}</td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:8px 40px 32px;">
            <h3 style="margin:0 0 12px;color:#888;font-size:13px;text-transform:uppercase;letter-spacing:1px;">📍 Ubicación donde fue encontrada</h3>
            <img src="${mapUrl}" alt="Mapa de ubicación" style="width:100%;border-radius:8px;" />
          </td>
        </tr>
        <tr>
          <td style="background:#f7f7f7;padding:20px 40px;text-align:center;">
            <p style="margin:0;color:#bbb;font-size:12px;">PetRadar · Notificación automática del sistema</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}