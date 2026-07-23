    const functions = require('firebase-functions/v1');
    const nodemailer = require('nodemailer');
    const admin  = require('firebase-admin')
    const cors = require('cors')({ origin: true });
    const fetch = require('node-fetch'); // You might need to install node-fetch
    const { Expo } = require('expo-server-sdk');

   


    // const axios = require("axios");

    admin.initializeApp();


  const db = admin.firestore();


  // functions/index.js
const { onCall, HttpsError } = require("firebase-functions/v2/https");
// const admin = require("firebase-admin");

// if (!admin.apps.length) {
//   admin.initializeApp();
// }

// Get a reference to the Firestore Database
// const db = admin.firestore();

exports.getOrCreateAdmins = onCall(async (request) => {
  // Extract the new profile data fields from the request payload
  const { email, password, firstname, lastname, telephone, role, status } = request.data;

  // Basic authentication parameter validation
  if (!email || !password) {
    throw new HttpsError("invalid-argument", "Email and password are required.");
  }

  let userRecord;

  try {
    // 1. Try to get existing user
    userRecord = await admin.auth().getUserByEmail(email);
  } catch (error) {
    if (error.code === "auth/user-not-found") {
      try {
        // 2. Create user if they don't exist
        userRecord = await admin.auth().createUser({
          email: email,
          password: password,
          emailVerified: true,
        });
      } catch (createError) {
        throw new HttpsError("internal", `Failed to create user: ${createError.message}`);
      }
    } else {
      throw new HttpsError("internal", `Auth lookup failed: ${error.message}`);
    }
  }

  try {
    // 3. Set the admin custom claim payload
    await admin.auth().setCustomUserClaims(userRecord.uid, { admin: true });

    // 4. Save/Update additional profile information in Firestore using the UID
    await db.collection("admins").doc(userRecord.uid).set({
      firstname: firstname,
      lastname: lastname,
      telephone: telephone,
      email: email,
      role : role,
      status: status,
      isAdmin: true,
      updatedAt: admin.firestore.FieldValue.serverTimestamp() // Safe server-side time tracking
    }, { merge: true }); // 'merge: true' prevents overwriting other existing fields on the document

    return { success: true, message: `Admin profile initialized completely for ${email}` };

  } catch (dbOrClaimError) {
    throw new HttpsError("internal", `Failed to set profile/claims: ${dbOrClaimError.message}`);
  }
});





exports.removeAdminRole = onCall(async (request) => {

  const { email } = request.data;

  // 1. Basic validation
  if (!email) {
    throw new HttpsError("invalid-argument", "The email parameter is required.");
  }

  try {
    // 2. Look up user profile details by email 
    const userRecord = await admin.auth().getUserByEmail(email);

    // 3. Completely clear custom claims by passing an empty object
    // Alternatively, pass { admin: false } to match your existing rules logic
    await admin.auth().setCustomUserClaims(userRecord.uid, {});

    // 4. Keep your Firestore collection synchronized with the state change
    await db.collection("admins").doc(userRecord.uid).set({
      isAdmin: false,
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    }, { merge: true });

    return { 
      success: true, 
      message: `Admin access privileges successfully revoked for ${email}` 
    };

  } catch (error) {
    if (error.code === "auth/user-not-found") {
      throw new HttpsError("not-found", "No user found with this email address.");
    }
    throw new HttpsError("internal", `Failed to revoke admin role: ${error.message}`);
  }
});




exports.addAdminRole = onCall(async (request) => {

  const { email } = request.data;

  // 1. Basic validation
  if (!email) {
    throw new HttpsError("invalid-argument", "The email parameter is required.");
  }

  try {
    // 2. Look up user profile details by email 
    const userRecord = await admin.auth().getUserByEmail(email);

    // 3. Completely clear custom claims by passing an empty object
    // Alternatively, pass { admin: false } to match your existing rules logic
    await admin.auth().setCustomUserClaims(userRecord.uid, { admin: true });

    // 4. Keep your Firestore collection synchronized with the state change
    await db.collection("admins").doc(userRecord.uid).set({
      isAdmin: true,
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    }, { merge: true });

    return { 
      success: true, 
      message: `Admin access privileges successfully revoked for ${email}` 
    };

  } catch (error) {
    if (error.code === "auth/user-not-found") {
      throw new HttpsError("not-found", "No user found with this email address.");
    }
    throw new HttpsError("internal", `Failed to revoke admin role: ${error.message}`);
  }
});






exports.addAdmin = functions.https.onCall((data, context) => {

    return admin.auth().getUserByEmail(data.email).then(user =>{

        return admin.auth().setCustomUserClaims(user.uid, {

            admin: true
        })
    }).then(() => {

        return {

            message: `Success! ${data.email} has been made an admin`

        }
        
    }).catch(errr =>{

        return errr;
        
    })
})


exports.removeAdmin = functions.https.onCall((data, context) => {
    return admin.auth().getUserByEmail(data.email).then(user =>{
        return admin.auth().setCustomUserClaims(user.uid, {
            admin: false
        })
    }).then(() => {
        return {
            message: `Success! ${data.email} is not an admin`
        }
    }).catch(errr =>{

        return errr;
        
    })
})


// exports.getOrCreateAdmin = functions.https.onCall(async(data, context) => {
//   // Extract the new profile data fields from the request payload
//   const { email, password, firstname, lastname, telephone, role, status } = data;

//   // Basic authentication parameter validation
//   if (!email || !password) {

//     return {

//       message: `Email and password are required`

//     } 

//     // throw new HttpsError("invalid-argument", "Email and password are required.");

//   }

//   let userRecord;

//   try {
//     // 1. Try to get existing user
//     userRecord = await admin.auth().getUserByEmail(email);

//   } catch (error) {

//     if (error.code === "auth/user-not-found") {

//       try {
//         // 2. Create user if they don't exist
//         userRecord = await admin.auth().createUser({
//           email: email,
//           password: password,
//           emailVerified: true,
//         });

//       } catch (createError) {

//          return {

//           message: `internal, Failed to create user: ${createError.message}`

//         } 

//         // throw new HttpsError("internal", `Failed to create user: ${createError.message}`);

//       }

//     } else {

//         return {

//           message: `internal, Auth lookup failed: ${error.message}`

//         } 

//       // throw new HttpsError("internal", `Auth lookup failed: ${error.message}`);

//     }

//   }

//   try {
//     // 3. Set the admin custom claim payload
//     await admin.auth().setCustomUserClaims(userRecord.uid, { admin: true });

//     // 4. Save/Update additional profile information in Firestore using the UID
//     await db.collection("admins").doc(userRecord.uid).set({
//       email, password, firstname, lastname, telephone, role, status,
//       firstname: firstname,
//       lastname: lastname,
//       telephone: telephone,
//       gender: gender,
//       role : role,
//       status: status,
//       isAdmin: true,
//       updatedAt: admin.firestore.FieldValue.serverTimestamp() // Safe server-side time tracking
//     }, { merge: true }); // 'merge: true' prevents overwriting other existing fields on the document

//     return { success: true, message: `Admin profile initialized completely for ${email}` };

//   } catch (dbOrClaimError) {

//     throw new HttpsError("internal", `Failed to set profile/claims: ${dbOrClaimError.message}`);

//   }

// });



// exports.getOrCreateAdmin = functions.https.onCall(async (data, context) => {

//   const { email, password } = data;

//   // Basic validation
//   if (!email || !password) {

//     throw new HttpsError("invalid-argument", "Email and password are required.");

//   }

//   let userRecord;

//   try {
//     // 1. Try to get existing user
//     userRecord = await admin.auth().getUserByEmail(email);

//   } catch (error) {

//     if (error.code === "auth/user-not-found") {
//       try {
//         // 2. Create user if they don't exist
//         userRecord = await admin.auth().createUser({
//           email: email,
//           password: password,
//           emailVerified: true,
//         });
//       } catch (createError) {
//         throw new HttpsError("internal", `Failed to create user: ${createError.message}`);
//       }
//     } else {
//       throw new HttpsError("internal", `Auth lookup failed: ${error.message}`);
//     }
//   }

//   try {
//     // 3. Set the admin claim
//     await admin.auth().setCustomUserClaims(userRecord.uid, { admin: true });
//     return { success: true, message: `Admin privileges set for ${email}` };
//   } catch (claimError) {
//     throw new HttpsError("internal", `Failed to set claims: ${claimError.message}`);
//   }
// });







exports.sendScheduledTriggeredEmailsPlatinum = functions.pubsub.schedule('0 8 1 * *').onRun(async (context) => {

    //  schedule: '0 10 * * 1', timeZone: 'Africa/Lagos' 
    // '0 8 1 * *'    every month       'every 5 minutes'

  const queryAnalythics = await admin.firestore().collection('analythics').get();

  const data = queryAnalythics.docs.map(doc => doc.data());
  
//   const dataInfo = [];

//   queryAnalythics.forEach(doc => {

//     dataInfo.push(doc.data());

//   });


  const snapshot = await admin.firestore().collection('subscribers').where('subscriberPlan', '==', 'Platinum').get();

  snapshot.forEach(async (doc) => {

    const subscriber = doc.data().userEmail;

    // use a function to check for this user demography -


    try {

      await admin.firestore().collection('mail').add({

        to: subscriber,

        message: {
            subject: 'Chillaxia Monthly Analysis!',
            html: `<!DOCTYPE html>
                    <html lang="en">
                    <head>
                        <meta charset="UTF-8">
                        <meta name="viewport" content="width=device-width, initial-scale=1.0">
                        <title>Chillaxia Subscriber Monthly Email</title>
                          
                    </head>
                    ${data.map(item => `
                        
                          <body style="font-family: sans-serif; display: flex; justify-content: center; align-items: center; margin: 0; background-color: white; padding-top: 50px; padding-bottom: 50px">
                            <div style=" background-color: white; width: 80%; border-radius: 10px; box-shadow: 0 0 10px rgba(0,0,0,0.1); align-items: center;margin-top: 50px; margin-bottom: 50px; margin-left:280px; padding-top:15px;">
                                <img src=${item.logo} alt="logo" width="80" height="80" style="margin:20px"/>
                                <div style=" display: flex; width: 100%; height: 100px; background-color: black; align-items: center; justify-content: center;">
                                    <h1 style="  color: white; font-weight: 500; margin-left: 40px">${item.caption}</h1>
                                </div>  
                                
                                <div style="  display: flex; padding-top: 50px; padding-bottom: 50px; align-items: center; background-color: purple;
                                    flex-direction: row;
                                    gap: 10px;">
                                    <div style="padding: 20px; color: white; width: 50%;">
                                        <h1 class="font-size: 34px;">
                                            ${item.herotext}
                                        </h1>
                                    </div>
                                    <div>
                                        <img src=${item.heropic} alt="logo" width="240" height="200"/>
                                    </div>
                                </div>
                                
                                <div style=" display: flex; padding-left: 50px;">
                                    <h1 style="font-weight: 500;">${item.subheading} </h1>
                                </div>

                                <div style="padding-left: 40px; padding-right: 40px;">
                                    ${  item.dataToSave?.map((i)=> (

                                               ` <div key=${i} style="display: flex; flex-direction: row; gap: 10px"; align-items: center>
                                                <div style="display: flex; flex-direction: row; gap: 10px; align-items: center; ">
                                                     
                                                    <div style="width:20; height:20; background-color:purple; margin-top:20px"></div>
                                                </div>
                                                <div  style=" align-items: flex-start; justify-content:flex-start"; margin-left:10>
                                                    <h3  style=" text-align: left; font-weight: 400; font-size: 18px; color: #666; line-height:30px;">
                                                        ${i.guidelinetext}
                                                    </h3>
                                                </div>
                                                </div>`
                                                
                                            ))

                                    }

                                
                                </div>

                                <div style="  display: flex;  flex-direction: column; background-color: purple; justify-content: space-between; padding-left: 50px; padding-right: 50px; padding-top:30px; padding-bottom: 30px;">

                                    <div style=" display: flex; >

                                    <h4 style="  
                                    color: white;
                                    align-items: flex-start;">
                                    info@chillaxianigeria.com
                                    </h4>

                                    <a href="https://chillaxianigeria.com/" style="                          
                                    color: white;" >chillaxianigeria.com
                                    </a>
                                    </div>
                                

                                    <div style=" display: flex; flex-direction: row; align-items: center; gap: 10px; margin-left: 50px">

                                    <a  href="" style=" width: 40px; height: 40px; border-radius: 20px; justify-content: center; align-items: center; display: flex; padding-top:10; padding-left:10">
                                        <img src=${item.facebookicon} alt="logo" width="20" height="20" style="margin-top:10; margin-left:10"/>
                                    </a>

                                    <a  href="" style=" width: 40px; height: 40px; border-radius: 20px; justify-content: center; align-items: center; display: flex; padding-top:10; padding-left:10">
                                        <img src=${item.instaicon} alt="logo" width="20" height="20" style="margin-top:10; margin-left:10"/>
                                    </a>

                                    <a  href="" style=" width: 40px; height: 40px; border-radius: 20px; justify-content: center; align-items: center; display: flex;  padding-top:10; padding-left:10">
                                    <img src=${item.tiktokicon} alt="logo" width="20" height="20" style="margin-top:10; margin-left:10"/>
                                    </a>

                                    <a  href="" style=" width: 40px; height: 40px; border-radius: 20px; justify-content: center; align-items: center;
                                    display: flex;  padding-top:10; padding-left:10" >
                                    <img src=${item.linkedinicon} alt="logo" width="20" height="20" style="margin-top:10; margin-left:10"/>
                                    </a>

                                    <a href="" style=" width: 40px; height: 40px; border-radius: 20px; justify-content: center; align-items: center;
                                    display: flex;  padding-top:10; padding-left:10">
                                        <img src=${item.twittericon} alt="logo" width="20" height="20"/ style="margin-top:10; margin-left:10">
                                    </a>
                                    </div>
                                </div>
                            </div>  
                        </body>
                        
                        
                        
                        `)}
                    </html>`,
        },

      });

    } catch (error) {

      console.error(`Error sending verification email to ${subscriber}:`, error);

    }

  });

  return null;

});


exports.sendScheduledTriggeredEmailsPremium = functions.pubsub.schedule('0 8 1 * *').onRun(async (context) => {

    //  schedule: '0 10 * * 1', timeZone: 'Africa/Lagos' 
    // '0 8 1 * *'    every month       'every 5 minutes'

  const queryAnalythics = await admin.firestore().collection('analythics').get();

  const data = queryAnalythics.docs.map(doc => doc.data());
  
//   const dataInfo = [];

//   queryAnalythics.forEach(doc => {

//     dataInfo.push(doc.data());

//   });


  const snapshot = await admin.firestore().collection('subscribers').where('subscriberPlan', '==', 'Premium').get();

  snapshot.forEach(async (doc) => {

    const subscriber = doc.data().userEmail;

    // use a function to check for this user demography -


    try {

      await admin.firestore().collection('mail').add({

        to: subscriber,

        message: {
            subject: 'Chillaxia Monthly Analysis!',
            html: `<!DOCTYPE html>
                    <html lang="en">
                    <head>
                        <meta charset="UTF-8">
                        <meta name="viewport" content="width=device-width, initial-scale=1.0">
                        <title>Chillaxia Subscriber Monthly Email</title>
                          
                    </head>
                    ${data.map(item => `
                        
                          <body style="font-family: sans-serif; display: flex; justify-content: center; align-items: center; margin: 0; background-color: white; padding-top: 50px; padding-bottom: 50px">
                            <div style=" background-color: white; width: 80%; border-radius: 10px; box-shadow: 0 0 10px rgba(0,0,0,0.1); align-items: center;margin-top: 50px; margin-bottom: 50px; margin-left:280px; padding-top:15px;">
                                <img src=${item.logo} alt="logo" width="80" height="80" style="margin:20px"/>
                                <div style=" display: flex; width: 100%; height: 100px; background-color: black; align-items: center; justify-content: center;">
                                    <h1 style="  color: white; font-weight: 500; margin-left: 40px">${item.caption}</h1>
                                </div>  
                                
                                <div style="  display: flex; padding-top: 50px; padding-bottom: 50px; align-items: center; background-color: purple;
                                    flex-direction: row;
                                    gap: 10px;">
                                    <div style="padding: 20px; color: white; width: 50%;">
                                        <h1 class="font-size: 34px;">
                                            ${item.herotext}
                                        </h1>
                                    </div>
                                    <div>
                                        <img src=${item.heropic} alt="logo" width="240" height="200"/>
                                    </div>
                                </div>
                                
                                <div style=" display: flex; padding-left: 50px;">
                                    <h1 style="font-weight: 500;">${item.subheading} </h1>
                                </div>

                                <div style="padding-left: 40px; padding-right: 40px;">
                                    ${  item.dataToSave?.map((i)=> (

                                               ` <div key=${i} style="display: flex; flex-direction: row; gap: 10px"; align-items: center>
                                                <div style="display: flex; flex-direction: row; gap: 10px; align-items: center; ">
                                                     
                                                    <div style="width:20; height:20; background-color:purple; margin-top:20px"></div>
                                                </div>
                                                <div  style=" align-items: flex-start; justify-content:flex-start"; margin-left:10>
                                                    <h3  style=" text-align: left; font-weight: 400; font-size: 18px; color: #666; line-height:30px;">
                                                        ${i.guidelinetext}
                                                    </h3>
                                                </div>
                                                </div>`
                                                
                                            ))

                                    }

                                
                                </div>

                                <div style="  display: flex;  flex-direction: column; background-color: purple; justify-content: space-between; padding-left: 50px; padding-right: 50px; padding-top:30px; padding-bottom: 30px;">

                                    <div style=" display: flex; >

                                    <h4 style="  
                                    color: white;
                                    align-items: flex-start;">
                                    info@chillaxianigeria.com
                                    </h4>

                                    <a href="https://chillaxianigeria.com/" style="                          
                                    color: white;" >chillaxianigeria.com
                                    </a>
                                    </div>
                                

                                    <div style=" display: flex; flex-direction: row; align-items: center; gap: 10px; margin-left: 50px">

                                    <a  href="" style=" width: 40px; height: 40px; border-radius: 20px; justify-content: center; align-items: center; display: flex; padding-top:10; padding-left:10">
                                        <img src=${item.facebookicon} alt="logo" width="20" height="20" style="margin-top:10; margin-left:10"/>
                                    </a>

                                    <a  href="" style=" width: 40px; height: 40px; border-radius: 20px; justify-content: center; align-items: center; display: flex; padding-top:10; padding-left:10">
                                        <img src=${item.instaicon} alt="logo" width="20" height="20" style="margin-top:10; margin-left:10"/>
                                    </a>

                                    <a  href="" style=" width: 40px; height: 40px; border-radius: 20px; justify-content: center; align-items: center; display: flex;  padding-top:10; padding-left:10">
                                    <img src=${item.tiktokicon} alt="logo" width="20" height="20" style="margin-top:10; margin-left:10"/>
                                    </a>

                                    <a  href="" style=" width: 40px; height: 40px; border-radius: 20px; justify-content: center; align-items: center;
                                    display: flex;  padding-top:10; padding-left:10" >
                                    <img src=${item.linkedinicon} alt="logo" width="20" height="20" style="margin-top:10; margin-left:10"/>
                                    </a>

                                    <a href="" style=" width: 40px; height: 40px; border-radius: 20px; justify-content: center; align-items: center;
                                    display: flex;  padding-top:10; padding-left:10">
                                        <img src=${item.twittericon} alt="logo" width="20" height="20"/ style="margin-top:10; margin-left:10">
                                    </a>
                                    </div>
                                </div>
                            </div>  
                        </body>
                        
                        
                        
                        `)}
                    </html>`,
        },

      });

    } catch (error) {

      console.error(`Error sending verification email to ${subscriber}:`, error);

    }

  });

  return null;

});




exports.sendScheduledTriggeredEmailsStandard = functions.pubsub.schedule('0 8 1 * *').onRun(async (context) => {

    //  schedule: '0 10 * * 1', timeZone: 'Africa/Lagos' 
    // '0 8 1 * *'    every month       'every 5 minutes'

  const queryAnalythics = await admin.firestore().collection('analythics').get();

  const data = queryAnalythics.docs.map(doc => doc.data());
  
//   const dataInfo = [];

//   queryAnalythics.forEach(doc => {

//     dataInfo.push(doc.data());

//   });


  const snapshot = await admin.firestore().collection('subscribers').where('subscriberPlan', '==', 'Standard').get();

  snapshot.forEach(async (doc) => {

    const subscriber = doc.data().userEmail;

    // use a function to check for this user demography -


    try {

      await admin.firestore().collection('mail').add({

        to: subscriber,

        message: {
            subject: 'Chillaxia Monthly Analysis!',
            html: `<!DOCTYPE html>
                    <html lang="en">
                    <head>
                        <meta charset="UTF-8">
                        <meta name="viewport" content="width=device-width, initial-scale=1.0">
                        <title>Chillaxia Subscriber Monthly Email</title>
                          
                    </head>
                    ${data.map(item => `
                        
                          <body style="font-family: sans-serif; display: flex; justify-content: center; align-items: center; margin: 0; background-color: white; padding-top: 50px; padding-bottom: 50px">
                            <div style=" background-color: white; width: 80%; border-radius: 10px; box-shadow: 0 0 10px rgba(0,0,0,0.1); align-items: center;margin-top: 50px; margin-bottom: 50px; margin-left:280px; padding-top:15px;">
                                <img src=${item.logo} alt="logo" width="80" height="80" style="margin:20px"/>
                                <div style=" display: flex; width: 100%; height: 100px; background-color: black; align-items: center; justify-content: center;">
                                    <h1 style="  color: white; font-weight: 500; margin-left: 40px">${item.caption}</h1>
                                </div>  
                                
                                <div style="  display: flex; padding-top: 50px; padding-bottom: 50px; align-items: center; background-color: purple;
                                    flex-direction: row;
                                    gap: 10px;">
                                    <div style="padding: 20px; color: white; width: 50%;">
                                        <h1 class="font-size: 34px;">
                                            ${item.herotext}
                                        </h1>
                                    </div>
                                    <div>
                                        <img src=${item.heropic} alt="logo" width="240" height="200"/>
                                    </div>
                                </div>
                                
                                <div style=" display: flex; padding-left: 50px;">
                                    <h1 style="font-weight: 500;">${item.subheading} </h1>
                                </div>

                                <div style="padding-left: 40px; padding-right: 40px;">
                                    ${  item.dataToSave?.map((i)=> (

                                               ` <div key=${i} style="display: flex; flex-direction: row; gap: 10px"; align-items: center>
                                                <div style="display: flex; flex-direction: row; gap: 10px; align-items: center; ">
                                                     
                                                    <div style="width:20; height:20; background-color:purple; margin-top:20px"></div>
                                                </div>
                                                <div  style=" align-items: flex-start; justify-content:flex-start"; margin-left:10>
                                                    <h3  style=" text-align: left; font-weight: 400; font-size: 18px; color: #666; line-height:30px;">
                                                        ${i.guidelinetext}
                                                    </h3>
                                                </div>
                                                </div>`
                                                
                                            ))

                                    }

                                
                                </div>

                                <div style="  display: flex;  flex-direction: column; background-color: purple; justify-content: space-between; padding-left: 50px; padding-right: 50px; padding-top:30px; padding-bottom: 30px;">

                                    <div style=" display: flex; >

                                    <h4 style="  
                                    color: white;
                                    align-items: flex-start;">
                                    info@chillaxianigeria.com
                                    </h4>

                                    <a href="https://chillaxianigeria.com/" style="                          
                                    color: white;" >chillaxianigeria.com
                                    </a>
                                    </div>
                                

                                    <div style=" display: flex; flex-direction: row; align-items: center; gap: 10px; margin-left: 50px">

                                    <a  href="" style=" width: 40px; height: 40px; border-radius: 20px; justify-content: center; align-items: center; display: flex; padding-top:10; padding-left:10">
                                        <img src=${item.facebookicon} alt="logo" width="20" height="20" style="margin-top:10; margin-left:10"/>
                                    </a>

                                    <a  href="" style=" width: 40px; height: 40px; border-radius: 20px; justify-content: center; align-items: center; display: flex; padding-top:10; padding-left:10">
                                        <img src=${item.instaicon} alt="logo" width="20" height="20" style="margin-top:10; margin-left:10"/>
                                    </a>

                                    <a  href="" style=" width: 40px; height: 40px; border-radius: 20px; justify-content: center; align-items: center; display: flex;  padding-top:10; padding-left:10">
                                    <img src=${item.tiktokicon} alt="logo" width="20" height="20" style="margin-top:10; margin-left:10"/>
                                    </a>

                                    <a  href="" style=" width: 40px; height: 40px; border-radius: 20px; justify-content: center; align-items: center;
                                    display: flex;  padding-top:10; padding-left:10" >
                                    <img src=${item.linkedinicon} alt="logo" width="20" height="20" style="margin-top:10; margin-left:10"/>
                                    </a>

                                    <a href="" style=" width: 40px; height: 40px; border-radius: 20px; justify-content: center; align-items: center;
                                    display: flex;  padding-top:10; padding-left:10">
                                        <img src=${item.twittericon} alt="logo" width="20" height="20"/ style="margin-top:10; margin-left:10">
                                    </a>
                                    </div>
                                </div>
                            </div>  
                        </body>
                        
                        
                        
                        `)}
                    </html>`,
        },

      });

    } catch (error) {

      console.error(`Error sending verification email to ${subscriber}:`, error);

    }

  });

  return null;

});



// GROUP NOTIFICATION



exports.sendNotificationToMultipleUsers = functions.firestore
  .document('messages/{messageId}')
  .onCreate(async (snap, context) => {
    const newMessage = snap.data();
    const senderId = newMessage.senderId;
    const groupId = newMessage.groupId;

    // Get FCM tokens of users in the specific group (excluding the sender)
    const userTokensSnapshot = await admin.firestore()
      .collection('users')
      .where('groupIds', 'array-contains', groupId) // Assuming users have a 'groupIds' array
      .get();

    const recipientTokens = [];
    userTokensSnapshot.forEach(doc => {
      const userData = doc.data();
      if (userData.fcmToken && userData.userId !== senderId) { // Ensure token exists and exclude sender
        recipientTokens.push(userData.fcmToken);
      }
    });

    if (recipientTokens.length > 0) {
      const payload = {
        notification: {
          title: 'New Message in Group!',
          body: newMessage.text,
        },
        data: {
          groupId: groupId,
          senderId: senderId,
        },
      };

      try {
        await admin.messaging().sendToDevice(recipientTokens, payload);
        console.log('Notification sent successfully to multiple users.');
      } catch (error) {
        console.error('Error sending notification:', error);
      }
    }
    return null;
});


// Sends a notifications to all users when a new message is posted.
exports.sendAllNotifications = functions.firestore.document('messages/{messageId}').onCreate(

  async (snapshot) => {


    const messageData = snapshot.data();
    const title = messageData.title;
    const body = messageData.body;

    
    const payload = {
      notification: {
        title: title,
        body: body,
        // icon: snapshot.data().profilePicUrl || '/images/profile_placeholder.png',
        // click_action: `https://${process.env.GCLOUD_PROJECT}.firebaseapp.com`,
      }
    };

    // Get the list of device tokens.
    const allTokens = await admin.firestore().collection('users').get();
    const tokens = [];
    allTokens.forEach((doc) => {
      tokenDoc = doc.data().expoPushToken;
      tokens.push(tokenDoc);
    });

    if (tokens.length > 0) {
      // Send notifications to all tokens.
      const response = await admin.messaging().send(tokens, payload);
      await cleanupTokens(response, tokens);
      functions.logger.log('Notifications have been sent and tokens cleaned up.');
    }
});


  // Cleans up the tokens that are no longer valid.
function cleanupTokens(response, tokens) {
 // For each notification we check if there was an error.
 const tokensDelete = [];
 response.results.forEach((result, index) => {
   const error = result.error;
   if (error) {
     functions.logger.error('Failure sending notification to', tokens[index], error);
     // Cleanup the tokens that are not registered anymore.
     if (error.code === 'messaging/invalid-registration-token' ||
         error.code === 'messaging/registration-token-not-registered') {
       const deleteTask = admin.firestore().collection('fcmTokens').doc(tokens[index]).delete();
       tokensDelete.push(deleteTask);
     }
   }
 });
 return Promise.all(tokensDelete);
}



exports.sendTargetedNotification = functions.firestore
  .document("messages/{messageId}")
  .onCreate(async (snap, context) => {
    // 1. Get the recipient user's ID
    const recipientUid = snap.data().recipientUid;

    // 2. Fetch the recipient's registration tokens from your database
    const tokensSnapshot = await admin.firestore()
      .collection("fcmTokens")
      .doc(recipientUid)
      .get();
    
    const tokens = tokensSnapshot.data().tokens; // Assume tokens are stored in an array or map

    if (!tokens || tokens.length === 0) {
      return console.log("No registration tokens found for user.");
    }

    // 3. Create the message payload
    const message = {
      notification: {
        title: "New Message",
        body: "You have a new message from a friend.",
      },
      data: {
        // Optional data payload for custom handling in the app
        messageId: context.params.messageId,
      },
    };
    
    // 4. Send the message to all tokens in a batch
    const response = await admin.messaging().sendEachForMulticast({ // or sendEach/sendAll depending on array size and use case
      tokens: tokens,
      notification: message.notification,
      data: message.data,
    }); 
    
    console.log(response.successCount + " messages were sent successfully");
    // Handle failed messages (e.g., remove invalid tokens from your database)
    if (response.failureCount > 0) {
        const failedTokens = [];
        response.responses.forEach((resp, index) => {
            if (!resp.success) {
                failedTokens.push(tokens[index]);
            }
        });
        console.log('List of failed tokens:', failedTokens);
        // Logic to remove failed tokens from your database
    }

  });


  ////



exports.sendNotificationToMultipleUsers = functions.https.onCall(async (data, context) => {

  // const recipientTokens = data.fcmTokens;


  cors(req, res, async () => {


  const title = data.title;
  const body = data.body;

  // Get the list of device tokens.
  const allTokens = await admin.firestore().collection('users').get();
  const tokens = [];
  allTokens.forEach((doc) => {
    tokenDoc = doc.data().expoPushToken;
    tokens.push(tokenDoc);
  });  

  const multicastMessage = {
    notification: {
      title: title,
      body: body,
    },
    tokens: tokens,
  };

 
  try {
    const response = await admin.messaging().sendEachForMulticast(multicastMessage);
    console.log(`${response.successCount} messages were sent successfully`);

    if (response.failureCount > 0) {
      const failedTokens = [];
      response.responses.forEach((resp, index) => {
        if (!resp.success) {
          failedTokens.push(recipientTokens[index]);
        }
      });
      console.log("List of failed tokens:", failedTokens);
      // Implement logic to remove failed tokens from your database
    }

    return { success: true };
  } catch (error) {
    console.error("Error sending multicast message:", error);
    return { success: false, error: error.message };
  }



  });

 
});


//////




exports.sendExpoPushNotifications = functions.https.onCall(async (data, context) => {
  // Ensure the user is authenticated

  if (!context.auth) {
    throw new functions.https.HttpsError("unauthenticated", "User must be authenticated.");
  }

  const { title, body } = data;

  // 1. Fetch all user tokens from your Firestore database
  const userTokens = [];

  const usersSnapshot = await admin.firestore().collection("users").get();

  usersSnapshot.forEach(doc => {
    const token = doc.data().expoPushToken;
    if (token) {
      userTokens.push(token);
    }
  });

  if (userTokens.length === 0) {
    console.log("No users with push tokens found.");
    return { success: true, message: "No notifications sent." };
  }

  // 2. Prepare the Expo Push API request payload
  const messages = userTokens.map(token => ({
    to: token,
    sound: "default",
    title: title,
    body: body,
    // Add any custom data you need
    data: { extraData: 'some data' },
  }));

  // 3. Send the batch request to Expo's Push API using node-fetch
  try {
    const response = await fetch('https://exp.host/--/api/v2/push/send', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(messages),
    });

    const result = await response.json();
    console.log("Expo Push API response:", result);

    // Optional: Handle invalid tokens returned in the result
    if (result.data) {
      const invalidTokens = result.data
        .filter(item => item.status === 'error' && item.details.error === 'DeviceNotRegistered')
        .map(item => item.to);
      
      if (invalidTokens.length > 0) {
        console.warn("Invalid tokens found. Consider removing them from your database:", invalidTokens);
      }
    }

    return { success: true, message: "Notifications sent successfully." };
    
  } catch (error) {
    console.error("Error sending notifications via Expo:", error);
    throw new functions.https.HttpsError("internal", "Failed to send notifications.", error);
  }
});



// functions/index.js

exports.subscribeToTopic = functions.https.onCall(async (data, context) => {
  // Optional: Check if the user is authenticated
  if (!context.auth) {

    throw new functions.https.HttpsError(
      'unauthenticated',
      'The function must be called while authenticated.'
    );
  }

  const { token, topic } = data;

  try {

    await admin.messaging().subscribeToTopic(token, topic);

    console.log(`Successfully subscribed token ${token} to topic '${topic}'`);

    return { success: true };

  } catch (error) {

    console.error('Error subscribing to topic:', error);

    throw new functions.https.HttpsError('internal', 'Failed to subscribe to topic.');

  }

});



// Example of a Cloud Function that sends a notification to the 'all_users' topic
exports.sendToAllUsers = functions.https.onCall(async (data, context) => {


  const {title, body} = data


  const message = {

    notification: {

      title: title,

      body: body,
    },

    topic: "all_users",
    
  };

  try {
    const response = await admin.messaging().send(message);
    console.log("Successfully sent message to topic:", response);
    return { success: true, message: 'Your notification is sent successfully!' };
  } catch (error) {
    console.error("Error sending topic message:", error);
    return { success: false, error: error.message };
  }
});



// let expo = new Expo();

exports.sendPushNotification = functions.firestore
  .document('notifications/{notificationId}')
  .onCreate(async (snap, context) => {
    const notificationData = snap.data();
    const token = notificationData.expoPushToken; // Assuming you store the token in Firestore
    const title = notificationData.title;
    const body = notificationData.body;

    if (!Expo.isExpoPushToken(token)) {
      console.error(`Push token ${token} is not a valid Expo push token`);
      return;
    }

    let messages = [];
    messages.push({
      to: token,
      sound: 'default',
      title: title,
      body: body,
      data: { withSome: 'data' },
    });

    let chunks = expo.chunkPushNotifications(messages);
    let tickets = [];

    for (let chunk of chunks) {
      try {
        let ticketChunk = await expo.sendPushNotificationsAsync(chunk);
        console.log(ticketChunk);
        tickets.push(...ticketChunk);
      } catch (error) {
        console.error('Error sending push notification chunk:', error);
      }
    }

    // You can process tickets here to check for errors or receipts
  });




// firebase/functions/index.js

const expo = new Expo({

  accessToken: "j6RmLDX7fHDXJug9cSpsRdwvv26ObsRSPtNDiJjz",
  useFcmV1: true,

});



exports.sendBroadcastNotification = functions.https.onCall(async (data, context) => {

        const { title, body, announcementId } = data;

        if (!title || !body) {
          throw new functions.https.HttpsError('invalid-argument', 'Title and body are required.');
        }

        // 1. Fetch all Expo push tokens from your Firestore collection.
        const allTokens = [];
        try {
          const usersSnapshot = await admin.firestore().collection('users').get();
          usersSnapshot.forEach(doc => {
            const token = doc.data().expoPushToken;
            if (token && Expo.isExpoPushToken(token)) {
              allTokens.push(token);
            }
          });
        } catch (error) {
          console.error('Error fetching tokens:', error);
          throw new functions.https.HttpsError('internal', 'Could not retrieve tokens.');
        }

        // 2. Construct notification messages for all users.
        const messages = allTokens.map(token => ({
          to: token,
          sound: 'default',
          title: title,
          body: body,
          data: { 
            screen: "Announcements",
            params: announcementId,
            path: `Announcements`,
          },
        }));

        // 3. Batch the notifications and send them with `expo-server-sdk`.
        const chunks = expo.chunkPushNotifications(messages);
        const tickets = [];

        let ticketIdToTokenMap = {};

        for (const chunk of chunks) {
          try {
            const ticketChunk = await expo.sendPushNotificationsAsync(chunk);
            tickets.push(...ticketChunk);
          } catch (error) {
            console.error('Error sending chunk:', error);
          }
        }


      let receiptIds = [];

      for (let ticket of tickets) {
        // NOTE: Not all tickets have IDs; for example, tickets for notifications
        // that could not be enqueued will have error information and no receipt ID.
        if (ticket.status === 'ok') {
          receiptIds.push(ticket.id);
        }
        
      }

      let receiptIdChunks = expo.chunkPushNotificationReceiptIds(receiptIds);

      (async () => {
        // Like sending notifications, there are different strategies you could use
        // to retrieve batches of receipts from the Expo service.
        const tokensToDelete = [];

        for (let chunk of receiptIdChunks) {

          try {

            let receipts = await expo.getPushNotificationReceiptsAsync(chunk);
            console.log(receipts);

            // The receipts specify whether Apple or Google successfully received the
            // notification and information about an error, if one occurred.

            for (let receiptId in receipts) {

              let { status, message, details } = receipts[receiptId];

              if (status === 'ok') {
                continue;
              } else if (status === 'error') {
                console.error(
                  `There was an error sending a notification: ${message}`
                );

                if (details && details.error) {

                    const invalidToken = ticketIdToTokenMap[receiptId];

                      if (invalidToken) {

                        tokensToDelete.push(invalidToken);

                      }

                  // The error codes are listed in the Expo documentation:
                  // https://docs.expo.io/push-notifications/sending-notifications/#individual-errors
                  // You must handle the errors appropriately.

                  console.error(`The error code is ${details.error}`);
                  
                }
              }

            }

          } catch (error) {

            console.error(error);

          }

        }


          // Perform bulk deletion from Firestore
        if (tokensToDelete.length > 0) {

          await deleteInvalidTokensFromDatabase(tokensToDelete);

          console.log(`Deleted ${tokensToDelete.length} invalid tokens from the database.`);

        }

      })()


})




async function deleteInvalidTokensFromDatabase(invalidTokens) {

  if (invalidTokens.length === 0) return;

  // Use a batch for efficiency
  const batch = db.batch();
  const tokensRef = db.collection('users'); // Replace with your actual collection name

  // Query and batch delete operations
  for (const token of invalidTokens) {

    const snapshot = await tokensRef.where('expoPushToken', '==', token).get();

    snapshot.docs.forEach(doc => {

      batch.delete(doc.ref);

    });

  }

  await batch.commit();

}

 
exports.notifyAllUsersOnNewAnnouncement = functions.firestore.document('announcements/{announcementId}')
  .onCreate(async (snap, context) => {
    const newAnnouncement = snap.data();
    
    // 1. Get all user FCM tokens from Firestore
    const tokensSnapshot = await admin.firestore().collection('users').get(); // Collection where you store tokens
    const tokens = [];
    tokensSnapshot.forEach(doc => {
      // Assuming you store tokens in a field named 'token' in each document
      const token = doc.data().expoPushToken; 
      if (token) {
        tokens.push(token);
      }
    });

    if (tokens.length === 0) {
      console.log('No tokens found. Aborting notification.');
      return null;
    }

    // 2. Construct the notification payload with the data object
    const payload = {
      notification: {
        title: newAnnouncement.title,
        body: newAnnouncement.message,
      },
      data: {
        // The data object for navigation/handling on the client side
        // screen: newAnnouncement.navigationData.screen,
        // params: JSON.stringify(newAnnouncement.navigationData.params), // Stringify complex objects for FCM data payload
        screen: "Announcements",
        params: context.params.announcementId
      },
      // Send to all tokens using the 'tokens' property
      tokens: tokens, 
    };


    // 3. Batch the notifications and send them with `expo-server-sdk`.

    const chunks = expo.chunkPushNotifications(payload);
    const tickets = [];

    for (const chunk of chunks) {
      try {
        const ticketChunk = await expo.sendPushNotificationsAsync(chunk);
        tickets.push(...ticketChunk);
      } catch (error) {
        console.error('Error sending chunk:', error);
      }
    }




    // // 3. Send the messages in a batch
    // try {
    //   const response = await admin.messaging().sendMulticast(payload);
    //   console.log('Notifications sent successfully:', response.successCount, 'sent');
    // } catch (error) {
    //   console.error('Error sending notifications:', error);
    // }
    
    return null;
});


  // SINGLE NOTIFICATION



exports.sendSingleNotifications = functions.firestore.document('pushnotifications/{pushnotificationId}').onCreate(
  async (snapshot) => {
    const messageData = snapshot.data();
    const title = messageData.title;
    const recipientId = messageData.recipientId; // Assuming your message document has a recipientId field
    const messageText = messageData.text;

    // Exit if the message has no recipient
    if (!recipientId) {
      return null;
    }

    try {
      // Get the recipient's FCM token from Firestore
      const userDoc = await admin.firestore().doc(`users/${recipientId}`).get();
      const recipientToken = userDoc.data().fcmToken;

      // Exit if the recipient has no token
      if (!recipientToken) {
        return null;
      }

      // Create the notification payload
      const payload = {
        notification: {
          title: title ,
          body: messageText,
        },
        data: {
          messageId: snapshot.id,
          recipientId: recipientId,
        },
      };

      // Send the notification to the recipient's device
      const response = await admin.messaging().send(recipientToken, payload);
      console.log('Successfully sent message:', response);
      
      return response;

    } catch (error) {
      console.log('Error sending message:', error);
      return null;
    }
  }
);


exports.sendNotification = functions.firestore
    .document('users/{userId}/messages/{messageId}')
    .onCreate(async (snap, context) => {
        const message = snap.data();
        const userId = context.params.userId;

        // Retrieve the FCM token for the user
        const userDoc = await admin.firestore().collection('users').doc(userId).get();
        const fcmToken = userDoc.data().fcmToken;

        if (fcmToken) {
            const payload = {
                notification: {
                    title: 'New Message!',
                    body: message.text,
                },
            };

            return admin.messaging().send(fcmToken, payload);

            // return   admin.messaging().send(message)
            //         .then((response) => {
            //             console.log('Successfully sent message:', response);
            //         })
            //         .catch((error) => {
            //             console.log('Error sending message:', error);
            //         });


        }
        return null;
});


exports.sendSingleNotificationCallable = functions.https.onCall(async (data, context) => {
  // Authentication check (optional but recommended for callable functions)
  if (!context.auth) {
    throw new functions.https.HttpsError(
      'unauthenticated',
      'Only authenticated users can send notifications.'
    );
  }

//   const recipientToken = data.token;
  const messageTitle = data.title;
  const messageBody = data.body;

  if ( !messageBody || !messageTitle) {
    throw new functions.https.HttpsError(
      'invalid-argument',
      'The function must be called with a recipient token, title, and text.'
    );
  }

  const messagePayload = {
    notification: {
      title: messageTitle,
      body: messageBody,
    },
    token: "ExponentPushToken[TPrPLHLBgrnidfV2HRHSJE]",
  };

  try {
    const response = await admin.messaging().sendToDevice(messagePayload);
    console.log('Successfully sent message:', response);
    return { success: true, messageId: response };
  } catch (error) {
    console.error('Error sending message:', error);
    throw new functions.https.HttpsError('internal', 'Unable to send message', error);
  }
});


