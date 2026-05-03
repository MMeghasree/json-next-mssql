# Next.js JSONPlaceholder to MSSQL Project

## Project Overview
This project is a Next.js single page application that fetches JSON data from JSONPlaceholder API and stores it into MSSQL database using Stored Procedures.  
A database snapshot is also created for backup.

## Technologies Used
- Next.js (TypeScript)
- JSONPlaceholder REST API
- MSSQL (SQL Server)
- Stored Procedure
- Database Snapshot
- GitHub

## Features
- Fetch user data from JSONPlaceholder API
- Display users in Next.js UI
- Store fetched users into MSSQL database
- Insert done using Stored Procedure (`sp_InsertUser`)
- Snapshot created for backup (`TestDB_Snapshot`)

## API Used
https://jsonplaceholder.typicode.com/users

## How to Run Project
1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:

   ```bash
   npm run dev
   ```

3. Open in browser:
   [http://localhost:3000](http://localhost:3000)

## Database Setup

Run the SQL script in:
`sql/setup.sql`

This script will create:

* Database `TestDB`
* Table `Users`
* Stored Procedure `sp_InsertUser`
* Snapshot query

## Folder Structure

* `app/page.tsx` → UI page
* `app/api/storeUsers/route.ts` → API route for storing users in DB
* `lib/db.ts` → MSSQL connection file
* `sql/setup.sql` → Database + Stored Procedure + Snapshot script 

``
