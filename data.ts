export const profile = {
  name: 'Princy',
  role: 'Web Developer · CSE Student · AI Explorer',
  tagline: 'A little corner of the internet where curiosity blooms.',
  introduction: 'I’m Princy Y, a computer science and engineering student. I love building things, but my favourite part of coding is the moment a tricky idea finally clicks. Right now I’m exploring creative web development and how AI models work.',
  hobbies: 'I love gardening, drawing and playing outdoors. I’m also curious about new languages and the latest technologies.',
  animals: 'I have a soft spot for English lavender and very fluffy cats and dogs.',
  github: 'Princy-y', email: '', linkedin: 'https://www.linkedin.com/in/princy-y/', resume: '',
  leetcode: 'https://leetcode.com/u/itz_Princy/', codolio: 'https://codolio.com/profile/itz_Princy'
}

const base = 'https://github.com/Princy-y/'
const defaults = {demo:''}
export const projects = [
  {...defaults, name:'ExplainCrop AI', screenshot:'/projects/gradcam.webp',width:640,height:455, caption:'Grad-CAM overlay · Purple chloris prediction', repo:base+'ExplainCrop_AI',
    stack:'Python · PyTorch · CNN · Grad-CAM',
    summary:'Which part of a leaf influenced the prediction? I designed a plant disease classifier and added heatmaps to make that question easier to explore.',
    study:'A convolutional neural network takes a leaf image and predicts a disease class. I used Grad-CAM to highlight regions that influenced that particular prediction. The overlay lets you compare those regions with visible symptoms. It doesn’t tell you whether the diagnosis is correct.'},
  {...defaults, name:'DreamChase', screenshot:'/projects/dream.webp',width:1240,height:780, caption:'Career input → personalised roadmap', repo:base+'DreamChase',
    stack:'Gemini · Multimodal AI',
    summary:'I designed a career coach that uses Gemini to suggest learning directions from documents and images.',
    study:'A résumé and a photograph of a certificate can both give context for career guidance. I added multimodal input so people could share either format. I also planned a verification step for the skills behind each recommendation.'},
  {...defaults, name:'StaySmart', screenshot:'/projects/stay.webp',width:1240,height:780, caption:'Home page → hotel search', repo:base+'StaySmart',
    stack:'React · Redux Toolkit · Node.js · Express · MongoDB',
    summary:'I built a hotel booking app where people can search, filter properties and reserve rooms.',
    study:'I used Redux Toolkit for state shared across the booking interface. On the server, I organised the REST API into modular Express endpoints backed by MongoDB.'},
  {...defaults, name:'Food Predictor', screenshot:'/projects/food.webp',width:955,height:989, caption:'Notebook output · True and predicted labels', repo:base+'Food_Predictor',
    stack:'Python · Machine learning',
    summary:'My machine learning project during the AI and GenAI internship at YBI Foundation.',
    study:'I cleaned and preprocessed the dataset, trained a model for food-related predictions and evaluated it using standard metrics. I documented the workflow in the repository.'}
]

export const skills = {
  Languages: ['Java','Python','C','C++','JavaScript','SQL'],
  Web: ['React','FastAPI','Node.js','Express','REST APIs','MongoDB'],
  'AI & vision': ['PyTorch','Torchvision','ResNet-50','Grad-CAM'],
  Tools: ['Git','GitHub','VS Code','Postman']
}
export const journey = [
 ['April 2026','Fundamentals of Deep Learning','NVIDIA Deep Learning Institute'],
 ['June – July 2026','AI & GenAI intern · YBI Foundation','I worked on prompt automation and supervised learning, and compared multimodal models.'],
 ['August 2026','PromptWars Virtual','Top 400 globally · Google for Developers and Hack2skill']
]
export const learning = [
 ['AI models','What did the model notice?','I can start with a leaf, look at a prediction, then use a heatmap to ask which parts of the image mattered.','ExplainCrop-AI'],
 ['Creative web','How can a drawing respond to a visitor?','Try tapping Momo or opening the village map. I’m exploring how little interactions can turn a page into a place.','home'],
 ['Problem solving','Why does a solution work?','I enjoy mathematics and programming most when I can see the idea behind a solution. That moment of understanding is what I’m after.','skills']
]
export const messages = ['I’m Momo! Pick a sprig in the lavender garden.','Can you spot my fluffy friend by the sketchbook?','Psst… tap the pink heart above!']
