import { createExecutionPlan } from "./server/gemini";

console.log("\n🤖 AI Agent Output Demo - Small Projects\n");
console.log("=".repeat(80));

async function showAIOutputs() {
  const projects = [
    {
      name: "📝 Simple Contact Form",
      prompt: "Create a contact form with name, email, message fields and send to email"
    },
    {
      name: "📊 Expense Tracker", 
      prompt: "Create an expense tracker to add, view, and categorize daily expenses"
    },
    {
      name: "🔔 Notification System",
      prompt: "Create a notification system that sends alerts via email and SMS"
    }
  ];

  for (const project of projects) {
    console.log(`\n\n${project.name}`);
    console.log("=".repeat(80));
    console.log(`📋 Prompt: "${project.prompt}"`);
    console.log("-".repeat(80));

    try {
      const plan = await createExecutionPlan(
        project.prompt,
        ["Email API", "SMS API", "Database", "React", "Node.js"],
        (update) => {
          if (update.type === 'thinking' || update.type === 'planning') {
            console.log(`   ${update.message}`);
          }
        }
      );

      console.log(`\n✅ AI Agent Response:\n`);
      console.log(`🎯 Goal: ${plan.goal}`);
      console.log(`⚡ Complexity: ${plan.complexity.toUpperCase()}`);
      console.log(`⏱️  Estimated Time: ${plan.estimatedTotalTime}`);
      console.log(`📈 Total Steps: ${plan.steps.length}`);
      
      console.log(`\n💡 AI Reasoning:`);
      console.log(`   ${plan.reasoning}\n`);

      console.log(`📋 Execution Plan (${plan.steps.length} Steps):\n`);
      
      plan.steps.forEach((step, index) => {
        console.log(`   Step ${step.stepNumber}: ${step.description}`);
        console.log(`   ├─ Duration: ${step.estimatedDuration}`);
        console.log(`   ├─ Tools Needed: ${step.toolsNeeded.join(", ") || "None"}`);
        if (step.dependencies.length > 0) {
          console.log(`   └─ Dependencies: Step ${step.dependencies.join(", Step ")}`);
        } else {
          console.log(`   └─ Dependencies: None (can start immediately)`);
        }
        if (index < plan.steps.length - 1) {
          console.log("");
        }
      });

    } catch (error) {
      console.error(`\n❌ Error: ${error instanceof Error ? error.message : error}`);
    }

    console.log("\n" + "=".repeat(80));
  }

  console.log("\n\n🎉 Demo Complete! AI Agent successfully analyzed all projects.\n");
}

showAIOutputs();
