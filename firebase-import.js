/**
 * Import JSON Files to Firebase Firestore
 * Node.js script to upload questions from JSON files
 */

const admin = require('firebase-admin');
const fs = require('fs').promises;
const readline = require('readline');

// TODO: Download your service account key from Firebase Console
// Go to: Project Settings > Service Accounts > Generate New Private Key
const serviceAccount = require('./serviceAccountKey.json');

// Initialize Firebase Admin
admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

// Import green questions
async function importGreenQuestions(filePath) {
    try {
        const fileContent = await fs.readFile(filePath, 'utf8');
        const questions = JSON.parse(fileContent);
        
        const batch = db.batch();
        let count = 0;
        
        for (const q of questions) {
            const docRef = db.collection('green_questions').doc();
            batch.set(docRef, {
                question: q.question,
                imageUrl: q.image,
                answer: q.answer,
                isActive: true,
                createdAt: admin.firestore.FieldValue.serverTimestamp()
            });
            count++;
        }
        
        await batch.commit();
        console.log(`✅ Successfully imported ${count} green zone questions!`);
        return count;
        
    } catch (error) {
        console.log(`❌ Error importing green questions: ${error.message}`);
        return 0;
    }
}

// Import yellow questions
async function importYellowQuestions(filePath) {
    try {
        const fileContent = await fs.readFile(filePath, 'utf8');
        const questions = JSON.parse(fileContent);
        
        const batch = db.batch();
        let count = 0;
        
        for (const q of questions) {
            const docRef = db.collection('yellow_questions').doc();
            batch.set(docRef, {
                question: q.question,
                answer: q.answer,
                isActive: true,
                createdAt: admin.firestore.FieldValue.serverTimestamp()
            });
            count++;
        }
        
        await batch.commit();
        console.log(`✅ Successfully imported ${count} yellow zone questions!`);
        return count;
        
    } catch (error) {
        console.log(`❌ Error importing yellow questions: ${error.message}`);
        return 0;
    }
}

// Import red questions
async function importRedQuestions(filePath) {
    try {
        const fileContent = await fs.readFile(filePath, 'utf8');
        const questions = JSON.parse(fileContent);
        
        const batch = db.batch();
        let count = 0;
        
        for (const q of questions) {
            const docRef = db.collection('red_questions').doc();
            batch.set(docRef, {
                question: q.question,
                options: q.options,
                correctIndex: q.correctIndex,
                isActive: true,
                createdAt: admin.firestore.FieldValue.serverTimestamp()
            });
            count++;
        }
        
        await batch.commit();
        console.log(`✅ Successfully imported ${count} red zone questions!`);
        return count;
        
    } catch (error) {
        console.log(`❌ Error importing red questions: ${error.message}`);
        return 0;
    }
}

// Main function
async function main() {
    console.log('\n🔥 Firebase Firestore - JSON Importer\n');
    console.log('='.repeat(60));
    
    try {
        // Check if command line arguments provided
        if (process.argv.length === 5) {
            // Quick import mode
            const [greenPath, yellowPath, redPath] = process.argv.slice(2);
            console.log('\n📦 Batch Import Mode\n');
            
            let total = 0;
            total += await importGreenQuestions(greenPath);
            total += await importYellowQuestions(yellowPath);
            total += await importRedQuestions(redPath);
            
            console.log(`\n✅ Total questions imported: ${total}`);
            
        } else {
            // Interactive mode
            let running = true;
            
            while (running) {
                console.log('\n📋 Select question type to import:');
                console.log('1. Green Zone (Image-based)');
                console.log('2. Yellow Zone (True/False)');
                console.log('3. Red Zone (Multiple Choice)');
                console.log('4. Import All');
                console.log('5. View Statistics');
                console.log('6. Exit');
                
                const choice = await question('\nEnter your choice (1-6): ');
                
                switch (choice.trim()) {
                    case '1':
                        const greenPath = await question('Enter path to green questions JSON file: ');
                        await importGreenQuestions(greenPath.trim());
                        break;
                        
                    case '2':
                        const yellowPath = await question('Enter path to yellow questions JSON file: ');
                        await importYellowQuestions(yellowPath.trim());
                        break;
                        
                    case '3':
                        const redPath = await question('Enter path to red questions JSON file: ');
                        await importRedQuestions(redPath.trim());
                        break;
                        
                    case '4':
                        console.log('\n📁 Import all questions:');
                        const gPath = await question('Green questions file path: ');
                        const yPath = await question('Yellow questions file path: ');
                        const rPath = await question('Red questions file path: ');
                        
                        let total = 0;
                        total += await importGreenQuestions(gPath.trim());
                        total += await importYellowQuestions(yPath.trim());
                        total += await importRedQuestions(rPath.trim());
                        
                        console.log(`\n✅ Total questions imported: ${total}`);
                        break;
                        
                    case '5':
                        // Show statistics
                        const greenCount = (await db.collection('green_questions').get()).size;
                        const yellowCount = (await db.collection('yellow_questions').get()).size;
                        const redCount = (await db.collection('red_questions').get()).size;
                        
                        console.log('\n📊 Question Statistics:');
                        console.log(`   Green Zone:  ${greenCount} questions`);
                        console.log(`   Yellow Zone: ${yellowCount} questions`);
                        console.log(`   Red Zone:    ${redCount} questions`);
                        console.log(`   Total:       ${greenCount + yellowCount + redCount} questions`);
                        break;
                        
                    case '6':
                        console.log('\n👋 Goodbye!');
                        running = false;
                        break;
                        
                    default:
                        console.log('❌ Invalid choice. Please try again.');
                }
            }
        }
        
    } catch (error) {
        console.error(`❌ Error: ${error.message}`);
    } finally {
        rl.close();
        process.exit(0);
    }
}

// Run the script
main();
