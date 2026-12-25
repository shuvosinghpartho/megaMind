/**
 * Bangla for the Results section. The data file stays in English and holds every number;
 * this file only maps an English label to its Bangla. A label with no entry is shown as is.
 */
export const resultsBn: Record<string, string> = {
  // tabs
  'Understand the prompt': 'প্রম্পট বোঝা',
  'Pick the skill': 'স্কিল বাছা',
  'Find the elements': 'এলিমেন্ট খোঁজা',
  'Tell what each element is': 'এলিমেন্ট চেনা',
  'Name the icon': 'আইকনের নাম',
  // builds
  'Transformer + character CNN': 'ট্রান্সফরমার + ক্যারেক্টার CNN',
  'N-gram embedding + linear layer': 'N-gram এমবেডিং + লিনিয়ার লেয়ার',
  'YOLO11 small, page only': 'YOLO11 স্মল, শুধু পেজ',
  'Small CNN': 'ছোট CNN',
  'Two small CNNs, averaged': 'দুটি ছোট CNN, গড় করা',
  // roles
  'Reads what the user typed and marks the tasks, apps and details in it, in English, Banglish and Bangla.': 'ব্যবহারকারী যা লিখেছেন তা পড়ে কাজ, অ্যাপ আর খুঁটিনাটি চিহ্নিত করে: ইংরেজি, বাংলিশ ও বাংলায়।',
  'Chooses which saved skill best matches the prompt, so a known task is replayed instead of worked out again.': 'প্রম্পটের সঙ্গে কোন সেভ করা স্কিল সবচেয়ে মেলে তা বাছে, যাতে চেনা কাজ নতুন করে না ভেবে আবার চালানো যায়।',
  'Draws a box around every button, input field and card on the page.': 'পেজের প্রতিটি বাটন, ইনপুট ফিল্ড আর কার্ডের চারপাশে বক্স আঁকে।',
  'Looks inside each box and says whether it is an icon, a button, an input, text or something else.': 'প্রতিটি বক্সের ভেতরে দেখে বলে এটা আইকন, বাটন, ইনপুট, লেখা, নাকি অন্য কিছু।',
  'Says which of 81 icons a box shows, such as Search, Home or Settings, by averaging two small CNNs.': '৮১টি আইকনের মধ্যে বক্সে কোনটি আছে, যেমন Search, Home বা Settings, তা দুটি ছোট CNN-এর গড় থেকে বলে।',
  // io
  'Typed prompt': 'লেখা প্রম্পট', 'Tasks, apps, details': 'কাজ, অ্যাপ, খুঁটিনাটি', 'Prompt': 'প্রম্পট', 'The matching skill': 'মিলে যাওয়া স্কিল',
  'Screenshot': 'স্ক্রিনশট', 'Boxes': 'বক্স', 'Cropped box': 'কাটা বক্স', 'Element type': 'এলিমেন্টের ধরন', 'Icon crop': 'আইকনের ক্রপ', 'Icon name': 'আইকনের নাম',
  // questions
  'Does it understand what the user asked for?': 'ব্যবহারকারী কী চেয়েছেন তা কি বোঝে?',
  'Does it pick the right saved skill for a prompt?': 'প্রম্পটের জন্য ঠিক সেভ করা স্কিলটি কি বাছে?',
  'Can it find every element on a real screen?': 'আসল স্ক্রিনের প্রতিটি এলিমেন্ট কি খুঁজে পায়?',
  'Does it know what kind of element it is looking at?': 'কী ধরনের এলিমেন্ট দেখছে তা কি জানে?',
  'Once an icon is found, does it get the right name?': 'আইকন পাওয়ার পর কি ঠিক নাম দেয়?',
  // metrics
  'Whole sentence right': 'পুরো বাক্য ঠিক', 'Right skill first': 'প্রথম পছন্দেই ঠিক স্কিল', 'Right type on real screenshots': 'আসল স্ক্রিনশটে ঠিক ধরন', 'Right name first': 'প্রথমবারেই ঠিক নাম',
  'test, 3,398 sentences': 'টেস্ট, ৩,৩৯৮ বাক্য', 'test, 37 prompts': 'টেস্ট, ৩৭ প্রম্পট', 'test, 30 screenshots': 'টেস্ট, ৩০ স্ক্রিনশট', 'real set B, 82 crops': 'আসল সেট B, ৮২ ক্রপ', 'test, 392 icons': 'টেস্ট, ৩৯২ আইকন',
  // splits
  'Train': 'ট্রেন', 'Validation': 'ভ্যালিডেশন', 'Test': 'টেস্ট', 'Train (1,500 sample)': 'ট্রেন (১,৫০০ নমুনা)', 'Score not recorded': 'স্কোর রেকর্ড নেই', 'Not recorded': 'রেকর্ড নেই',
  'Test, drawn crops': 'টেস্ট, আঁকা ক্রপ', 'Real screenshots, set A': 'আসল স্ক্রিনশট, সেট A', 'Real screenshots, set B': 'আসল স্ক্রিনশট, সেট B', '136 crops': '১৩৬ ক্রপ', '82 crops': '৮২ ক্রপ', 'Test, screenshots only': 'টেস্ট, শুধু স্ক্রিনশট',
  // stats
  'Task tags right': 'কাজের ট্যাগ ঠিক', 'Detail tags right': 'খুঁটিনাটি ট্যাগ ঠিক', 'Action and app both right': 'অ্যাকশন ও অ্যাপ দুটোই ঠিক', 'Everything exact': 'সবকিছু হুবহু ঠিক', 'Detail F1': 'খুঁটিনাটি F1', 'Speed on a CPU': 'CPU-তে গতি',
  'Right skill in top 3': 'শীর্ষ ৩-এ ঠিক স্কিল', 'OmniACT test, first pick': 'OmniACT টেস্ট, প্রথম পছন্দ', 'OmniACT test, top 3': 'OmniACT টেস্ট, শীর্ষ ৩', 'Skills it knows': 'যত স্কিল চেনে', 'Training sentences': 'ট্রেনিং বাক্য', 'Epochs': 'এপক',
  'Precision': 'প্রিসিশন', 'Recall': 'রিকল', 'Training time': 'ট্রেনিং সময়', 'Stopped at': 'থেমেছে', 'Epoch 63 of 80': '৮০-র মধ্যে এপক ৬৩', 'Image size': 'ছবির মাপ',
  'Parameters': 'প্যারামিটার', 'Classes': 'ক্লাস', 'Icon, button, input, text, other': 'আইকন, বাটন, ইনপুট, লেখা, অন্যান্য',
  'Right name in top 3': 'শীর্ষ ৩-এ ঠিক নাম', 'Icon names': 'আইকনের নাম', 'Last CNN trained in': 'শেষ CNN ট্রেন হয়েছে',
  // charts
  'Validation score at every epoch': 'প্রতি এপকে ভ্যালিডেশন স্কোর', 'Validation score while training': 'ট্রেনিংয়ের সময় ভ্যালিডেশন স্কোর',
  'Epoch 1': 'এপক ১', 'Epoch 25': 'এপক ২৫', 'Epoch 63': 'এপক ৬৩', 'Epoch 10': 'এপক ১০', 'Epoch 80': 'এপক ৮০',
  'Whole sentence right, %': 'পুরো বাক্য ঠিক, %', 'mAP@0.5, %. The best epoch, 38, was kept.': 'mAP@0.5, %। সেরা এপক ৩৮ রাখা হয়েছে।', 'Right name first, %, measured every 10 epochs.': 'প্রথমবারেই ঠিক নাম, %, প্রতি ১০ এপকে মাপা।',
  // compares
  'Action and app right, by language (test)': 'ভাষা অনুযায়ী অ্যাকশন ও অ্যাপ ঠিক (টেস্ট)',
  'Bangla': 'বাংলা', 'Banglish': 'বাংলিশ', 'English': 'ইংরেজি', 'Mixed': 'মিশ্র', '107 prompts': '১০৭ প্রম্পট', '1,003 prompts': '১,০০৩ প্রম্পট', '2,194 prompts': '২,১৯৪ প্রম্পট', '112 prompts': '১১২ প্রম্পট',
  'First pick right, on four prompt sets': 'চারটি প্রম্পট সেটে প্রথম পছন্দ ঠিক', 'Hand-written test': 'হাতে লেখা টেস্ট', 'OmniACT test': 'OmniACT টেস্ট', 'Larger list, validation': 'বড় তালিকা, ভ্যালিডেশন', 'Larger list, test': 'বড় তালিকা, টেস্ট', '37 prompts': '৩৭ প্রম্পট', '60 prompts': '৬০ প্রম্পট', '57 prompts': '৫৭ প্রম্পট',
  'Test score for each element type': 'প্রতিটি এলিমেন্ট ধরনের টেস্ট স্কোর', 'Card': 'কার্ড', 'Button': 'বাটন', 'Input': 'ইনপুট', '113 boxes': '১১৩ বক্স', '750 boxes': '৭৫০ বক্স', '37 boxes': '৩৭ বক্স',
  'Two versions, same page-only test images': 'দুটি সংস্করণ, একই শুধু-পেজ টেস্ট ছবি', 'First, full screenshot': 'প্রথম, পুরো স্ক্রিনশট', 'Final, page only': 'চূড়ান্ত, শুধু পেজ',
  'Version 1 against version 2, on real screenshots': 'আসল স্ক্রিনশটে সংস্করণ ১ বনাম ২',
  'Five approaches, tested on the same 392 icons': 'একই ৩৯২ আইকনে পাঁচটি পদ্ধতির পরীক্ষা', 'HOG + logistic regression': 'HOG + লজিস্টিক রিগ্রেশন', 'ResNet-style CNN': 'ResNet-ধাঁচের CNN', 'Small CNN, first': 'ছোট CNN, প্রথম', 'Small CNN + ResNet average': 'ছোট CNN + ResNet গড়', 'Small CNN, new augmentation': 'ছোট CNN, নতুন অগমেন্টেশন', 'Two small CNNs averaged (final)': 'দুটি ছোট CNN-এর গড় (চূড়ান্ত)',
  'The final model was chosen on validation, not test.': 'চূড়ান্ত মডেল বাছা হয়েছে ভ্যালিডেশনে, টেস্টে নয়।',
  // data
  'Sentences': 'বাক্য', 'Actions': 'অ্যাকশন', 'Train / val / test': 'ট্রেন / ভ্যাল / টেস্ট', 'Trained from': 'ট্রেন হয়েছে', 'Scratch, 25 epochs, 29 min': 'শূন্য থেকে, ২৫ এপক, ২৯ মিনিট',
  'Skills in training': 'ট্রেনিংয়ের স্কিল', 'Prompt sources': 'প্রম্পটের উৎস', 'Skill examples + OmniACT (MIT)': 'স্কিলের উদাহরণ + OmniACT (MIT)', 'Hand-written prompts': 'হাতে লেখা প্রম্পট', '74, half validation, half test': '৭৪টি, অর্ধেক ভ্যালিডেশন, অর্ধেক টেস্ট', 'Optimiser': 'অপ্টিমাইজার',
  'Screenshots': 'স্ক্রিনশট', '191 after 45 duplicates removed': '৪৫টি ডুপ্লিকেট বাদ দিয়ে ১৯১', 'Boxes ': 'বক্স', 'Apps': 'অ্যাপ', 'Facebook, Finder, Maps, WhatsApp, YouTube': 'Facebook, Finder, Maps, WhatsApp, YouTube',
  'Drawn crops': 'আঁকা ক্রপ', 'Real crops, labelled by hand': 'আসল ক্রপ, হাতে লেবেল করা', 'Val and test use': 'ভ্যাল ও টেস্টে ব্যবহার', 'Unseen icons, screenshots and fonts': 'অদেখা আইকন, স্ক্রিনশট ও ফন্ট',
  'Icon images': 'আইকনের ছবি', '2,805 after 118 copies removed': '১১৮টি কপি বাদ দিয়ে ২,৮০৫', 'Sources': 'উৎস', 'App screenshots and icon libraries': 'অ্যাপ স্ক্রিনশট ও আইকন লাইব্রেরি', 'Split by': 'ভাগ করা হয়েছে', 'Drawing: all colours and flips stay together': 'ড্রয়িং ধরে: সব রং ও উল্টানো রূপ একসঙ্গে থাকে',
  // reading
  'A sentence counts only if every tag in it is right. Task and detail tags are scored one word at a time, so they read higher. The full output adds the rules that turn tags into actions. Train, validation and test share no sentence.': 'একটি বাক্য গণ্য হয় তখনই, যখন তার প্রতিটি ট্যাগ ঠিক। কাজ ও খুঁটিনাটি ট্যাগ শব্দ ধরে ধরে মাপা হয়, তাই সেগুলোর সংখ্যা বেশি দেখায়। ট্রেন, ভ্যালিডেশন ও টেস্টে কোনো বাক্য মেলে না।',
  'First pick is how often the top-ranked skill is the right one. Top 3 allows three guesses. OmniACT sentences about the same task are kept in one split, so no near copy sits in both train and test.': 'প্রথম পছন্দ মানে শীর্ষ স্কিলটি কতবার ঠিক। শীর্ষ ৩-এ তিনটি অনুমানের সুযোগ। একই কাজের OmniACT বাক্য এক ভাগেই থাকে, তাই ট্রেন ও টেস্টে প্রায় একই কপি নেই।',
  'A box is right when it overlaps the true element enough. mAP@0.5 is the share found at that overlap, and mAP@0.5:0.95 asks the same under much stricter overlaps. Each app was split on its own, so every app appears in train, validation and test.': 'বক্স ঠিক ধরা হয় যখন সেটি আসল এলিমেন্টের সঙ্গে যথেষ্ট মেলে। mAP@0.5 হলো ওই মিলে যতটা পাওয়া গেছে তার হার, আর mAP@0.5:0.95 একই প্রশ্ন অনেক কড়া মিলে করে। প্রতিটি অ্যাপ আলাদাভাবে ভাগ করা, তাই সব অ্যাপ ট্রেন, ভ্যালিডেশন ও টেস্টে আছে।',
  'Most training crops were drawn by a program, so the 99.5% on drawn crops flatters the model. Set A is real screenshots that were used to find and fix mistakes. Set B was never used for that, which makes it the fair number.': 'বেশিরভাগ ট্রেনিং ক্রপ প্রোগ্রাম দিয়ে আঁকা, তাই আঁকা ক্রপে ৯৯.৫% মডেলকে বাড়িয়ে দেখায়। সেট A আসল স্ক্রিনশট, যা ভুল খুঁজে ঠিক করতে ব্যবহার হয়েছে। সেট B কখনো তাতে ব্যবহার হয়নি, তাই এটাই ন্যায্য সংখ্যা।',
  'Right name first is how often the first guess is the correct icon. Top 3 allows three guesses. Every colour or flipped version of one drawing sits in the same split, so the test icons are drawings the model has not seen.': 'প্রথমবারেই ঠিক নাম মানে প্রথম অনুমানই সঠিক আইকন। শীর্ষ ৩-এ তিনটি অনুমান। একটি ড্রয়িংয়ের সব রং বা উল্টানো রূপ একই ভাগে থাকে, তাই টেস্ট আইকন মডেলের কাছে অদেখা ড্রয়িং।',
  // notes
  'Real sentences from Amazon MASSIVE are harder: 67.8% exact, against 96.4% for template sentences.': 'Amazon MASSIVE-এর আসল বাক্য কঠিনতর: ৬৭.৮% হুবহু ঠিক, টেমপ্লেট বাক্যে ৯৬.৪%।',
  'After a first test run (93.0% action and app, 82.7% exact), rules and one label convention were fixed from the test errors. The weights did not change.': 'প্রথম টেস্টের পর (অ্যাকশন ও অ্যাপ ৯৩.০%, হুবহু ৮২.৭%) টেস্টের ভুল দেখে নিয়ম আর একটি লেবেল রীতি ঠিক করা হয়েছে। ওয়েট বদলায়নি।',
  'The app holds 288 skills but this model knows 251, so it works together with rules and text matching, not alone.': 'অ্যাপে ২৮৮টি স্কিল আছে কিন্তু এই মডেল চেনে ২৫১টি, তাই এটি নিয়ম ও টেক্সট ম্যাচিংয়ের সঙ্গে মিলে কাজ করে, একা নয়।',
  'The larger list includes prompts added after training, which is why it scores lower.': 'বড় তালিকায় ট্রেনিংয়ের পর যোগ করা প্রম্পট আছে, তাই স্কোর কম।',
  'Each test set is small, 37 to 60 prompts.': 'প্রতিটি টেস্ট সেট ছোট, ৩৭ থেকে ৬০ প্রম্পট।',
  'The test set is 30 screenshots, so a gap of one or two points between versions means little.': 'টেস্ট সেটে ৩০টি স্ক্রিনশট, তাই সংস্করণের মধ্যে এক-দুই পয়েন্টের ফারাক তেমন কিছু বোঝায় না।',
  'The browser address bar was cropped out, leaving only the page.': 'ব্রাউজারের অ্যাড্রেস বার কেটে বাদ দেওয়া হয়েছে, শুধু পেজ আছে।',
  'Training started from COCO weights, then trained on these screenshots.': 'ট্রেনিং শুরু COCO ওয়েট থেকে, তারপর এই স্ক্রিনশটে।',
  'The honest score is set B, 91.5%, not the 99.5% on drawn crops.': 'সৎ স্কোর সেট B-র ৯১.৫%, আঁকা ক্রপের ৯৯.৫% নয়।',
  'Set A went from 94.1% to 97.8%, but mistakes seen there were fixed, so set B is the one to trust.': 'সেট A ৯৪.১% থেকে ৯৭.৮% হয়েছে, কিন্তু সেখানে দেখা ভুল ঠিক করা হয়েছে, তাই ভরসা সেট B।',
  '100% on train against 88.8% on test shows the model fits its training icons closely. More real icons would help.': 'ট্রেনে ১০০% আর টেস্টে ৮৮.৮% দেখায় মডেল ট্রেনিং আইকনের সঙ্গে খুব ঘনিষ্ঠ। আরও আসল আইকন সাহায্য করবে।',
  'Icons cut from real screenshots are the harder case: 87.0% on those alone, against 88.8% on every test icon.': 'আসল স্ক্রিনশট থেকে কাটা আইকন কঠিনতর: শুধু সেগুলোতে ৮৭.০%, সব টেস্ট আইকনে ৮৮.৮%।',
  // ready-made
  'Apple Vision OCR': 'Apple Vision OCR', 'Reads the text on the screen.': 'স্ক্রিনের লেখা পড়ে।',
  'Apple Foundation Model': 'Apple Foundation Model', 'Runs inside the Mac and picks the next step in apps and sites it has not seen.': 'ম্যাকের ভেতরেই চলে, অদেখা অ্যাপ ও সাইটে পরের ধাপ বাছে।',
  'Gemini API': 'Gemini API', 'Handles hard or multi-step prompts. It receives text only, never the screenshot.': 'কঠিন বা বহু-ধাপের প্রম্পট সামলায়। শুধু টেক্সট পায়, স্ক্রিনশট কখনো নয়।',
  'COCO YOLO11s weights': 'COCO YOLO11s ওয়েট', 'The starting point the screen detector was trained from.': 'স্ক্রিন ডিটেক্টর যেখান থেকে ট্রেন শুরু হয়েছে।',
  // tokens
  'Find one Search button in a 1,366 × 768 screenshot': '১,৩৬৬ × ৭৬৮ স্ক্রিনশটে একটি Search বাটন খোঁজা',
  'YOLO11s, on the device': 'YOLO11s, ডিভাইসেই',
}

import { lang, num } from '@/i18n'

/** A Results label in the language on screen. */
export const rt = (s: string) => (lang.value === 'bn' ? (resultsBn[s] ?? s) : s)
/** A percentage as the page shows it. */
export const rp = (s: string) => (lang.value === 'bn' ? num(rt(s)) : s)
