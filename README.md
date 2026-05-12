# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## MongoDB Atlas API

The project includes an Express + MongoDB API in `server/`.

Set your Atlas connection string in `.env`:

```bash
MONGODB_URI=mongodb+srv://<username>:<password>@cluster92764.on6khou.mongodb.net/adhyafy?retryWrites=true&w=majority
```

Replace `<username>` and `<password>` with your Atlas database user credentials. Make sure your current IP address is allowed in Atlas under **Network Access**.

```bash
npm run seed
npm run api
npm run dev
```

Local URLs:

- Frontend: `http://localhost:5173`
- API: `http://localhost:4000`
- Health: `http://localhost:4000/api/health`

Seeded users:

- Admin: `admin@adhyafy.local` / `password123`
- User: `user@adhyafy.local` / `password123`

Main API groups:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/plans`
- `GET /api/samples`
- `POST /api/orders`
- `GET /api/orders/me`
- `POST /api/payments/create-checkout-session`
- `GET /api/payments/mock-success/:paymentId`
- `GET /api/admin/orders`
- `POST /api/admin/songs/upload`

## S3 Audio Storage

Admin song uploads are stored in S3 bucket:

```txt
arn:aws:s3:::adhafy-audio-bucket
```

Set these values in `.env`:

```bash
AWS_REGION=us-east-1
AWS_S3_BUCKET=adhafy-audio-bucket
AWS_ACCESS_KEY_ID=your_access_key_id
AWS_SECRET_ACCESS_KEY=your_secret_access_key
```

Use an IAM user/role with least-privilege access to this bucket:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:PutObject",
        "s3:GetObject",
        "s3:DeleteObject"
      ],
      "Resource": "arn:aws:s3:::adhafy-audio-bucket/*"
    },
    {
      "Effect": "Allow",
      "Action": "s3:ListBucket",
      "Resource": "arn:aws:s3:::adhafy-audio-bucket"
    }
  ]
}
```

Recommended bucket settings:

- Keep **Block all public access** enabled.
- Do not make uploaded audio public.
- The API generates temporary signed URLs for playback in order tracking.
- Enable S3 default encryption, preferably SSE-S3 or SSE-KMS.
- Add CORS only if the browser will upload directly to S3 later. Current uploads go through the Express API, so bucket CORS is not required for uploads.

Optional S3 CORS for future direct browser upload:

```json
[
  {
    "AllowedOrigins": ["http://localhost:5173", "http://localhost:5175"],
    "AllowedMethods": ["GET", "PUT", "POST"],
    "AllowedHeaders": ["*"],
    "ExposeHeaders": ["ETag"],
    "MaxAgeSeconds": 3000
  }
]
```

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
