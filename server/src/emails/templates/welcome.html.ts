export const getWelcomeEmailHtml = (name: string) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Bienvenue sur My.Perfect|Academia</title>
</head>
<body style="background-color: #000000; color: #ffffff; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 40px; text-align: center; margin: 0;">
  <div style="max-width: 600px; margin: 0 auto; background: #121212; border-radius: 24px; padding: 40px; border: 1px solid #333333; box-shadow: 0 4px 30px rgba(0,0,0,0.5);">
    <div style="font-size: 24px; font-weight: bold; margin-bottom: 20px; letter-spacing: -0.5px;">
      My.Perfect<span style="color: #2997ff;">|</span>Academia
    </div>
    
    <h1 style="font-size: 28px; font-weight: 800; margin-bottom: 20px; tracking-tight: -0.5px;">
      Devenez un dev parfait.
    </h1>
    
    <p style="color: #86868b; font-size: 16px; line-height: 1.6; margin-bottom: 30px; font-weight: 300;">
      Bonjour ${name},<br><br>
      Bienvenue au sein de la plateforme d'apprentissage la plus premium de l'Afrique francophone. Vous êtes désormais équipé pour acquérir les compétences d'ingénierie web les plus prisées du marché international.
    </p>
    
    <a href="http://localhost:5173" style="background-color: #2997ff; color: #ffffff; text-decoration: none; padding: 12px 30px; border-radius: 9999px; font-weight: 500; font-size: 16px; display: inline-block; box-shadow: 0 4px 12px rgba(41, 151, 255, 0.25);">
      Commencer à apprendre
    </a>
    
    <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #222222; font-size: 12px; color: #86868b; font-weight: 300;">
      My.Perfect|Academia © 2026. "Devenez un dev parfait."
    </div>
  </div>
</body>
</html>
`;
