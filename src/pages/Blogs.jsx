const Blogs = () => {
  const blogs = [
    {
      id: 1,
      question: "What is useState and how does it work in React?",
      answer: "useState is a React Hook that allows you to add state to functional components. It returns an array with two elements: the current state value and a function to update it. When you call the update function, React re-renders the component with the new state value. For example, const [count, setCount] = useState(0) creates a state variable 'count' with initial value 0, and setCount is used to update it.",
      date: "2025-12-06"
    },
    {
      id: 2,
      question: "What is the purpose of useEffect in React?",
      answer: "useEffect is a Hook that lets you perform side effects in functional components. It runs after every render by default, but you can control when it runs using a dependency array. Common use cases include fetching data from APIs, subscribing to events, updating the document title, and setting up timers. The cleanup function returned from useEffect runs before the component unmounts or before the effect runs again.",
      date: "2025-12-06"
    },
    {
      id: 3,
      question: "What is a custom hook in React and when should you use one?",
      answer: "A custom hook is a JavaScript function whose name starts with 'use' and can call other Hooks. Custom hooks let you extract component logic into reusable functions. You should use custom hooks when you have stateful logic that needs to be shared across multiple components, or when you want to organize complex logic in a cleaner way. For example, a useAuth hook can handle authentication logic used across different components.",
      date: "2025-12-06"
    },
    {
      id: 4,
      question: "Difference between controlled and uncontrolled components? Which one is better?",
      answer: "Controlled components have their form data handled by React state. The input value is controlled by React and updated through setState. Uncontrolled components store their own state internally in the DOM, and you access values using refs. Controlled components are generally better because they give you more control, make it easier to validate input, and allow conditional rendering based on input values. However, uncontrolled components can be simpler for basic forms.",
      date: "2025-12-06"
    }
  ];

  return (
    <div style={{ 
      backgroundColor: '#f3f4f6', 
      minHeight: '100vh',
      padding: '60px 20px' 
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        
        {}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{
            fontSize: '48px',
            fontWeight: 'bold',
            color: '#111827',
            marginBottom: '16px'
          }}>
            Blogs
          </h1>
          <p style={{
            fontSize: '16px',
            color: '#6b7280'
          }}>
            Let's explore some basic concept that will make you a good developer
          </p>
        </div>

        {}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '30px'
        }}>
          {blogs.map((blog) => (
            <div 
              key={blog.id}
              style={{
                backgroundColor: 'white',
                padding: '40px',
                borderRadius: '15px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
              }}
            >
              {}
              <h2 style={{
                fontSize: '24px',
                fontWeight: 'bold',
                color: '#111827',
                marginBottom: '24px',
                paddingBottom: '16px',
                borderBottom: '1px dashed #e5e7eb'
              }}>
                {blog.question}
              </h2>

              {}
              <div style={{ marginBottom: '12px' }}>
                <span style={{
                  fontSize: '16px',
                  fontWeight: '600',
                  color: '#2563eb'
                }}>
                  Answer:
                </span>
              </div>

              {}
              <p style={{
                fontSize: '15px',
                lineHeight: '1.8',
                color: '#374151',
                marginBottom: '24px'
              }}>
                {blog.answer}
              </p>

              {}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                paddingTop: '16px',
                borderTop: '1px dashed #e5e7eb'
              }}>
                <svg 
                  width="18" 
                  height="18" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="#9ca3af" 
                  strokeWidth="2"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                <span style={{
                  fontSize: '14px',
                  color: '#9ca3af'
                }}>
                  Added at {blog.date}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Blogs;