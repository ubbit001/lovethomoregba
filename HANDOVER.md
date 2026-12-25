# Loveth's website: setup and handover

## Once (owner)
1. Create a free GitHub account, turn on two-step login, create a PUBLIC repository.
2. Add file > Upload files: drag in everything from the unzipped folder, then Commit.
3. Check that `.pages.yml` and `.github/workflows/publish.yml` are listed. Hidden files are often skipped. If missing: Add file > Create new file, type that exact name, paste the file's contents, Commit.
4. Settings > Pages > Source: **GitHub Actions**.
5. Actions tab > Publish website > Run workflow. A green tick means the site is live.
6. Domain: buy it, then Settings > Pages > Custom domain: lovethomoregba.com. Add at the domain's DNS page:
   - A records for @: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - CNAME for www: YOURUSERNAME.github.io
   Then tick Enforce HTTPS.
7. Settings > Collaborators > Add people: invite Loveth's GitHub account.
8. Send one test message on the Contact page and click the activation email FormSubmit sends her.

## Loveth: add a photo
1. Accept the GitHub invitation.
2. Go to https://app.pagescms.org, sign in with GitHub, open the repository. (The first time, the owner may need to approve installing Pages CMS on the repository.)
3. Add photos > Add item > upload the photo, type the collection name, title and description > Save.
4. Wait a few minutes and refresh the website.

Use JPG, PNG or WebP (not iPhone HEIC), about 2400px wide.
To remove a photo you added, delete its item and Save.

## If an update does not show
Open the Actions tab. A red cross means the last change had a mistake; the previous site stays online. Undo the change and save again.
