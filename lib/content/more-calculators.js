// Tool-specific "how to use" steps, tips and extra FAQs for the Calculator Hub tool pages.
// Merged with the about text and FAQs in ./calculators.js by ./index.js.
const more = {
  "percentage-calculator": {
    steps: [
      "Find the question that matches yours, such as \"What is X% of Y?\" or \"% change from X to Y\".",
      "Type your two numbers into that card.",
      "The answer appears instantly as you type — no button to press.",
      "Change the numbers to compare different scenarios.",
    ],
    tips: [
      "Use \"% change from X to Y\" for price rises, salary hikes and growth figures.",
      "\"X is Y% of what?\" finds the original price when you only know the discount amount.",
      "Increasing by 10% and then decreasing by 10% does not bring you back to the start.",
    ],
    faq: [
      ["How do I calculate marks percentage?", "Use \"X is what % of Y?\": enter your marks as X and the maximum marks as Y. For example, 450 out of 500 is 90%."],
      ["How do I add 18% to a price?", "Use \"Increase X by Y%\": enter the price and 18. For GST with CGST and SGST shown separately, try the GST Calculator."],
    ],
  },
  "gst-calculator": {
    steps: [
      "Enter the amount.",
      "Choose Add GST if the amount is before tax, or Remove GST if it already includes GST.",
      "Pick the GST rate — from 0.25% up to 40%, or type a custom rate — and whether the supply is within the state or inter-state.",
      "Read the net amount, GST, gross amount and the CGST/SGST or IGST split.",
    ],
    tips: [
      "Within-state sales split GST equally into CGST and SGST; inter-state sales use IGST.",
      "Use Remove GST to find the base price from an MRP or a tax-inclusive bill.",
      "Always confirm the correct rate for your goods or services before invoicing.",
    ],
    faq: [
      ["How do I add 18% GST to a price?", "Choose Add GST, enter the price and pick 18%. For example, ₹1,000 + 18% GST is ₹1,180 — within a state that is ₹90 CGST and ₹90 SGST."],
      ["Can I use a GST rate that isn't listed?", "Yes. Type it into the custom rate box, for example 7.5, and the result updates instantly."],
    ],
  },
  "emi-calculator": {
    steps: [
      "Choose a loan type — Home, Car or Personal — or just enter your own values.",
      "Enter the loan amount, the annual interest rate and the tenure in years or months.",
      "Read your monthly EMI, total interest and total payment.",
      "Scroll down to the year-wise amortisation table to see how the balance falls each year.",
    ],
    tips: [
      "A longer tenure lowers the EMI but increases the total interest you pay.",
      "Even a 0.5% lower interest rate saves a lot on a long home loan.",
      "Use the Loan Prepayment Calculator to see how extra payments cut your interest.",
    ],
    faq: [
      ["How is EMI calculated?", "EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), where P is the loan amount, r the monthly interest rate and n the number of months."],
      ["What is a safe EMI compared with my income?", "Many lenders prefer that all your EMIs together stay below about 40–50% of your monthly take-home pay. Keeping it lower leaves room for savings and emergencies."],
    ],
  },
  "age-calculator": {
    steps: [
      "Enter your date of birth.",
      "Leave \"Age on\" as today, or choose another date to find your age on that day.",
      "See your exact age in years, months and days.",
      "Check the totals in months, weeks, days, hours and minutes, and the countdown to your next birthday.",
    ],
    tips: [
      "Use \"Age on\" to check age limits for exams and job applications on a cut-off date.",
      "Click Reset to today to go back to the current date.",
      "Leap years are handled automatically.",
    ],
    faq: [
      ["How do I calculate my age on a specific date?", "Enter your date of birth and change the \"Age on\" date to the date you need, such as an exam's age cut-off date."],
      ["What if I was born on 29 February?", "Your age is still counted correctly. In years without 29 February, most people celebrate on 28 February or 1 March."],
    ],
  },
  "salary-calculator": {
    steps: [
      "Enter your annual CTC and choose the New or Old tax regime.",
      "Adjust the basic salary percentage, variable pay, professional tax and PF settings to match your offer letter.",
      "For the Old regime, add 80C investments, HRA exemption and other deductions.",
      "Read your monthly take-home pay and the breakdown of where your CTC goes.",
    ],
    tips: [
      "Variable pay and bonus are paid separately, so they are excluded from the monthly figure.",
      "Compare both regimes — the better one depends on how many deductions you can claim.",
      "Results are estimates; your employer's exact salary structure may differ.",
    ],
    faq: [
      ["Why is my take-home much lower than CTC ÷ 12?", "CTC includes the employer's PF, gratuity and yearly bonus, which you don't receive monthly. Employee PF, professional tax and income tax are also deducted."],
      ["Which tax regime should I choose?", "The New regime has lower rates but few deductions. The Old regime can work out better if you claim large deductions such as 80C and HRA. Switch between them to compare."],
    ],
  },
  "discount-calculator": {
    steps: [
      "Enter the original price.",
      "Choose Percent or Flat ₹ and enter the discount.",
      "Add an extra discount or a tax / GST rate if they apply.",
      "See the final price, how much you save and the effective discount.",
    ],
    tips: [
      "\"50% + 20% off\" is not 70% off — the extra discount applies to the already-reduced price.",
      "Add GST to see the real amount you will pay at the counter.",
      "Compare the effective discount across offers to find the best deal.",
    ],
    faq: [
      ["How do I calculate 20% off a price?", "Enter the price, choose Percent and type 20. For example, 20% off ₹1,500 is ₹300, so you pay ₹1,200."],
      ["How do stacked discounts work?", "The second discount is taken from the price after the first one. 50% then 20% off ₹1,000 gives ₹500, then ₹400 — an effective 60% discount."],
    ],
  },
  "date-difference-calculator": {
    steps: [
      "Choose Days between dates, or Add / subtract to move forward or back from a date.",
      "Pick the start and end dates (or a date and an amount of time).",
      "Tick Include end date if the last day should count.",
      "Read the difference in years, months, days, weeks, working days, hours and minutes.",
    ],
    tips: [
      "Include the end date when counting leave days or event durations.",
      "Use Add / subtract to find deadlines such as \"90 days from today\".",
      "Working days here exclude Saturdays and Sundays — use the Working Days Calculator for holidays.",
    ],
    faq: [
      ["How many days are there between two dates?", "Pick both dates and the calculator shows the total days, plus the same gap in weeks, months and years."],
      ["How do I find the date 100 days from today?", "Choose Add / subtract, keep today as the start date, add 100 days and read the result date."],
    ],
  },
  "time-duration-calculator": {
    steps: [
      "Choose Time between to measure a duration, or Add / subtract times to total several durations.",
      "Enter the start and end times, and tick Spans multiple days for overnight or multi-day work.",
      "Subtract a break in minutes and add an hourly rate if you want earnings.",
      "Read the total time, decimal hours, minutes, seconds and earnings.",
    ],
    tips: [
      "Decimal hours (for example 7.5) are what most timesheets and invoices need.",
      "Turn on Spans multiple days for night shifts that end after midnight.",
      "Add several durations to total a week of work.",
    ],
    faq: [
      ["How do I convert hours and minutes to decimal hours?", "Divide the minutes by 60 and add them to the hours: 7 hours 30 minutes is 7.5 hours. The calculator shows this automatically."],
      ["Can I calculate pay for my hours?", "Yes. Enter your hourly rate and the calculator multiplies it by the time worked, after any break."],
    ],
  },
  "working-days-calculator": {
    steps: [
      "Choose Working days between dates, or Add working days to a start date.",
      "Pick the dates, and choose which days are your weekend.",
      "Paste your holidays, one per line, such as \"2026-11-08 Diwali\".",
      "Read the working days, weekend days, holidays excluded and working hours.",
    ],
    tips: [
      "Use a negative number of days to count backwards from a date.",
      "Change the weekend days for six-day work weeks or non-Sunday weekends.",
      "Only holidays that fall on working days are subtracted.",
    ],
    faq: [
      ["How do I count business days between two dates?", "Pick the start and end dates, set your weekend days and add any public holidays — the calculator shows the number of working days."],
      ["How do I find a delivery date that is 15 working days away?", "Choose Add working days, set today as the start, enter 15 and add any holidays to see the exact date."],
    ],
  },
  "time-zone-converter": {
    steps: [
      "Choose the time zone you are converting from.",
      "Set the date and time.",
      "Add the cities or time zones you want to compare — search for places like Tokyo or Berlin.",
      "Read the matching local times, and use Copy all times to share them.",
    ],
    tips: [
      "Always include the date — daylight saving can change the time difference.",
      "Copy all times to paste meeting times into an email or chat.",
      "Remove zones you no longer need to keep the list short.",
    ],
    faq: [
      ["How do I schedule a meeting across time zones?", "Enter the meeting time in your own zone, add your colleagues' cities, and copy all the times to share with everyone."],
      ["Does it handle daylight saving time?", "Yes. Times are calculated for the date you choose, so clock changes in places like the UK, Europe and the US are taken into account."],
    ],
  },
  "loan-prepayment-calculator": {
    steps: [
      "Enter your loan amount, interest rate and tenure.",
      "Add prepayments: a one-time amount in a chosen month, an extra amount every month, or every year.",
      "Choose whether prepaying should reduce your tenure or your EMI.",
      "Compare the interest you save and the year-by-year balance with and without prepaying.",
    ],
    tips: [
      "Prepaying early in the loan saves far more interest than prepaying near the end.",
      "Reducing the tenure usually saves more interest than reducing the EMI.",
      "Check your lender's prepayment charges before you pay extra.",
    ],
    faq: [
      ["Can I combine different prepayments?", "Yes. Add a one-time amount, an extra payment every month and an extra payment every year together to see their combined effect on interest and tenure."],
      ["How much interest can a small extra payment save?", "On long home loans, even a small extra amount every month can save lakhs of rupees in interest. Enter your numbers to see the exact saving."],
    ],
  },
  "recipe-quantity-calculator": {
    steps: [
      "Paste or type your recipe, one ingredient per line.",
      "Choose By servings and enter how many it serves and how many you want — or choose By multiplier.",
      "Read the scaled recipe with every quantity adjusted.",
      "Copy the new quantities into your notes or shopping list.",
    ],
    tips: [
      "Write each ingredient with its amount first, like \"2 cups flour\".",
      "Spices and salt don't always scale exactly — add them gradually and taste.",
      "Baking times may change when you make a much larger or smaller batch.",
    ],
    faq: [
      ["How do I halve a recipe?", "Choose By multiplier and enter 0.5, or set \"I want to serve\" to half of the original servings."],
      ["Does it work with Indian measures like katori?", "Yes. Any number at the start of a line is scaled, whatever the unit, so \"2 katori rice\" becomes \"4 katori rice\" when doubled."],
    ],
  },
  "fuel-cost-calculator": {
    steps: [
      "Choose Single trip or Daily commute.",
      "Enter the distance and choose km or miles, and tick Return journey for a round trip.",
      "Enter your vehicle's mileage and today's fuel price per litre.",
      "Add tolls and parking and the number of people sharing, then read the total and per-person cost.",
    ],
    tips: [
      "Use your real-world mileage, not the brochure figure, for accurate results.",
      "Fuel prices vary by city and day — enter today's local price.",
      "Daily commute mode shows the monthly and yearly cost of driving to work.",
    ],
    faq: [
      ["How do I calculate fuel cost for a trip?", "Divide the distance by your mileage to get the litres needed, then multiply by the fuel price. The calculator does this for you and adds tolls and parking."],
      ["Can I use L/100 km or mpg?", "Yes. Switch the mileage unit between km/l, L/100km and mpg."],
    ],
  },
  "split-bill-calculator": {
    steps: [
      "Choose Split equally, or Split by items to charge each person only for what they had.",
      "Enter the bill amount (or the items) and add the people.",
      "Add GST, service charge and tip percentages, and turn on rounding if you like.",
      "See what each person pays and copy the summary to share on WhatsApp.",
    ],
    tips: [
      "In Split by items, tap names to mark who shared each dish.",
      "Tax, service and tip are shared in proportion to what each person ordered.",
      "Round up to whole rupees to make UPI payments simpler.",
    ],
    faq: [
      ["How do I split a bill when people ordered different things?", "Choose Split by items, add each dish with its price and tap the people who shared it. Everyone pays only for their share."],
      ["Can I share the result with my friends?", "Yes. Click Copy summary and paste it into WhatsApp or any chat."],
    ],
  },
  "online-calculator": {
    steps: [
      "Choose Basic for everyday sums or Scientific for functions like sin, log and powers.",
      "Click the buttons or type on your keyboard.",
      "Press = or Enter to see the result; Backspace deletes and Escape clears.",
      "Use memory keys (M+, MR, MC), check the history, and copy the result.",
    ],
    tips: [
      "Switch between DEG and RAD before using trigonometry functions.",
      "Your keyboard's number pad works for fast entry.",
      "Use the history to check earlier answers without retyping them.",
    ],
    faq: [
      ["Can I use my keyboard with the calculator?", "Yes. Type numbers and operators, press Enter for the result, Backspace to delete and Escape to clear."],
      ["What is the difference between DEG and RAD?", "They are two ways to measure angles. Use DEG (degrees) for most school and everyday maths, and RAD (radians) for higher maths and programming."],
    ],
  },
  "unit-converter": {
    steps: [
      "Choose a category such as length, mass, temperature, area, data size or land (Bigha, Kattha).",
      "Pick the units to convert from and to.",
      "Enter a value — the result updates instantly.",
      "Use Swap units to reverse the conversion, and Copy result to use it elsewhere.",
    ],
    tips: [
      "For land units, choose your region — a Bigha is a different size in different states.",
      "Data sizes are shown both in 1000-based units (MB, GB) and 1024-based units (MiB, GiB).",
      "The number system mode converts between binary, octal, decimal and hexadecimal.",
    ],
    faq: [
      ["How do I convert binary to decimal?", "Open the number system mode, set the input to Binary and type the number. The decimal, octal and hexadecimal values are shown together."],
      ["Why does my 1 TB drive show less space on my computer?", "Drive makers count 1 TB as 1,000 GB, while Windows counts in 1024-based units. Both describe the same space in different units."],
    ],
  },
};

export default more;
