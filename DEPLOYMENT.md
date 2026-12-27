# Deploy CloudWise (free-tier path)

## 1. Create Neon database
1. Create a Neon account using your college email.
2. Create a free Postgres project.
3. Copy the pooled connection string. Do not commit it.

## 2. Push to GitHub
1. Extract this ZIP.
2. Open the extracted `cloudwise-project` folder in VS Code.
3. Replace `[YOUR FULL NAME]` and `[YOUR ROLL NUMBER]` in README.
4. Run `npm install`, then `npm run dev` and test the app.
5. Create a public GitHub repository and push your own commits:
   ```bash
   git init
   git add .
   git commit -m "Initial CloudWise implementation"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

## 3. Deploy on Vercel
1. Import the GitHub repository into Vercel.
2. Choose Next.js; keep default build settings.
3. Add environment variables `DATABASE_URL` and `ROLL_NO`.
4. Deploy. Your frontend and API use the same Vercel project.
5. Test `https://YOUR-APP.vercel.app/api/health`, `/api/estimate`, saving a scenario, and opening its share URL.

## Important
- Use only the free plan approved in the assignment. Never enter a payment card or start a paid trial.
- Free-tier terms can change; check the provider dashboard before creating resources.
- Set `ROLL_NO` to your actual roll number. `/api/health` reports `ADD_ROLL_NUMBER` until configured.
- Commit from your own GitHub account and follow the hackathon deadline rules.
- This is a working starter, not a guarantee of full marks. Test calculations and explain the code in your viva.
