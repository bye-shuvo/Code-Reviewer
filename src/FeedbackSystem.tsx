import  { useState } from "react";

const FeedbackSystem = () => {

  const [aspects, setAspects] = useState([
    {
      title: "Readability",
      upvote: 0,
      downvote: 0
    },
    {
      title: "Performance",
      upvote: 0,
      downvote: 0
    },
    {
      title: "Security",
      upvote: 0,
      downvote: 0
    },
    {
      title: "Documentation",
      upvote: 0,
      downvote: 0
    },
    {
      title: "Testing",
      upvote: 0,
      downvote: 0
    }
  ]);

  const handleUpvote = (index : number) => {
    setAspects(prevAspects => 
      prevAspects.map((aspect, i) => 
        i === index 
          ? { ...aspect, upvote: aspect.upvote + 1 }
          : aspect
      )
    );
  };

  const handleDownvote = (index : number) => {
        setAspects(prevAspects => 
      prevAspects.map((aspect, i) => 
        i === index 
          ? { ...aspect, downvote: aspect.downvote + 1 }
          : aspect
      )
    );
  };

  return (
    <div className="my-0 mx-auto text-center w-mx-1200">
      <div className="flex wrap justify-content-center mt-30 gap-30">
        {
          aspects.map((aspect, index) => {
            return (<div key={index} className="pa-10 w-300 card">
              <h2>{aspect.title}</h2>
              <div className="flex my-30 mx-0 justify-content-around">
                <button className="py-10 px-15"
                  data-testid="upvote-btn-0"
                  onClick={() => handleUpvote(index)}>
                  👍 Upvote
                </button>
                <button className="py-10 px-15 danger"
                  data-testid="downvote-btn-0"
                  onClick={() => handleDownvote(index)}>
                  👎 Downvote
                </button>
              </div>
              <p className="my-10 mx-0" data-testid="upvote-count-0">
                Upvotes: <strong>{aspect.upvote}</strong>
              </p>
              <p className="my-10 mx-0" data-testid="downvote-count-0">
                Downvotes: <strong>{aspect.downvote}</strong>
              </p>
            </div>)
          })
        }
      </div>
    </div>
  );
};

export default FeedbackSystem;
