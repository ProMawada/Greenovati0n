import { useEffect, useState } from "react";
import './GreenovationChatPot.css';
import chatpot_image from "./photo/chatpot_image.png";

const ChatbaseIframe = () => {
  const [visible, setVisible] = useState(false);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  useEffect(() => {
    if (!visible || scriptLoaded) return;

    if (document.getElementById('VCc5OLUBbYGECKi5B0Ewj')) {
      setScriptLoaded(true);
      return;
    }

    const inline = document.createElement('script');
    inline.type = 'text/javascript';
    inline.text = `(function(){if(!window.chatbase||window.chatbase("getState")!=="initialized"){window.chatbase=(...arguments)=>{if(!window.chatbase.q){window.chatbase.q=[]}window.chatbase.q.push(arguments)};window.chatbase=new Proxy(window.chatbase,{get(target,prop){if(prop==="q"){return target.q}return(...args)=>target(prop,...args)}})}const onLoad=function(){const script=document.createElement("script");script.src="https://www.chatbase.co/embed.min.js";script.id="VCc5OLUBbYGECKi5B0Ewj";script.domain="www.chatbase.co";document.body.appendChild(script)};if(document.readyState==="complete"){onLoad()}else{window.addEventListener("load",onLoad)}})();`;

    document.body.appendChild(inline);
    setScriptLoaded(true);

  }, [visible, scriptLoaded]);

  const toggleIframe = () => setVisible(v => !v);

  return (
    <>
      <button
        className={`chat-toggle-btn fixed ${visible ? 'open' : ''}`}
        onClick={toggleIframe}
        aria-expanded={visible}
        aria-controls="chatbase-iframe"
        aria-label={visible ? 'Close chat' : 'Open chat'}
        type="button"
      >
        <img
          src={chatpot_image}
          alt={visible ? 'Close chat' : 'Open chat'}
          className="chat-toggle-icon"
        />
      </button>

      {/* الحاوية الثابتة خارج تدفّق الصفحة؛ تظهر وتختفي بانسيابية */}
      <div className={`chatpot ${visible ? 'open' : ''}`} aria-hidden={!visible}>
        <iframe
          id="chatbase-iframe"
          className="chatbase-iframe"
          src="https://www.chatbase.co/chatbot-iframe/VCc5OLUBbYGECKi5B0Ewj"
          frameBorder="0"
          title="Chatbot"
          allowFullScreen
        />
      </div>
    </>
  );
};

export default ChatbaseIframe;
