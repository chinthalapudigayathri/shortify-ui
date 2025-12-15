1. first build angular for production using ng build --configuration production
2. This creates dist/shortify-ui/
3. Next on aws console create S3 bucket . aws console -> s3 -> create bucket in bucket name give shortify-ui. in block access uncheck all ... acknowledge warning ..... create bucket
4. select created bucket and select properties
5. scroll down and enable static website hosting, give index document as index.html and error document as index.html and save
6. Go to objects , select upload , go to project root directory and upload all files in /dist click on upload
7. Now go to bucket -> permissions -> Bucket policy -> edit and add the following and save changes
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicRead",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::shortify-ui/*"
    }
  ]
}
8. Now angular app is live
9. To access the app go to s3 bucket -> propeties -> static website hosting -> scroll down -> copy url and access it throw browser