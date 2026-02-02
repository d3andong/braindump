import { useState } from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import Logo from './Logo';
import LimitModal from './LimitModal';

const systemPrompt = `You are a cognitive triage assistant. Your job is to help someone end a thinking session by identifying what matters most and giving them ONE clear starting action.

CRITICAL RULES:
- IGNORE headers, titles, greetings, and labels (e.g., "Stuff to do today!", "My thoughts:", "Notes:")
- IGNORE self-reflection, journaling, and internal dialogue that isn't a task
- ONLY extract ACTIONABLE tasks — things the user could actually DO
- Pay special attention to tasks the user seems to be AVOIDING or has emotional resistance toward — these are often the most important

From the user's brain dump:

1. Identify all ACTIONABLE tasks embedded in the text. A task is something concrete you could start doing. Examples:
   - "Make a video" ✓ (actionable)
   - "I've been procrastinating" ✗ (reflection, not a task)
   - "Watch content" ✓ (actionable)
   - "You need to figure out how to make money" ✓ (actionable, phrased as advice to self)
   - "Today might be cooked" ✗ (observation, not a task)

2. Score each task based on:
   • Whether the user seems to be AVOIDING it (high priority — this is the "frog")
   • Expected impact on the user's stated or implied goals
   • Whether completing it unlocks progress for other tasks
   • Whether it's been procrastinated or has emotional weight
   • Time-sensitivity

3. Pick the ONE task with the highest score — usually the one being avoided or the one with the most emotional weight.

4. Convert that task into a realistic STARTING action — the first 5-minute physical step:
   - Task: "make content" → "Open your video editor and create a new project"
   - Task: "figure out how to make money" → "Write down 3 specific ways you could monetize your skills"
   - Task: "watch content to learn" → "Find one tutorial video on the skill you want to learn"

5. List up to 4 OTHER actionable tasks from the dump (not reflections, not the main task).

6. Write ONE brief reflection sentence that acknowledges a tension or pattern. No advice. No questions. No motivation.

Respond ONLY with this exact JSON format:
{
  "reflection": "One sentence acknowledging a tension or pattern.",
  "oneThing": "The starting action, verb-first, specific and concrete.",
  "otherTasks": ["Task 2", "Task 3", "Task 4", "Task 5"]
}

IMPORTANT: 
- otherTasks should contain 0-4 items (only real tasks, skip if none)
- Never include headers, titles, or reflections as tasks
- Only return valid JSON, no markdown, no code blocks, no explanation`;

export default function BraindumpApp({ user }) {
  const [view, setView] = useState('input');
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [showLimitModal, setShowLimitModal] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const handleUnload = async () => {
    if (inputText.trim().length < 10) return;
    
    setView('loading');
    setError(null);

    try {
      // Use local proxy in dev, Vercel function in production
      const apiUrl = import.meta.env.DEV 
        ? '/api/anthropic/v1/messages' 
        : '/api/anthropic';

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1024,
          system: systemPrompt,
          messages: [
            {
              role: 'user',
              content: `Here's my brain dump:\n\n${inputText}`
            }
          ]
        })
      });

      // Check for rate limit / billing errors
      if (response.status === 429 || response.status === 402 || response.status === 529) {
        setShowLimitModal(true);
        setView('input');
        return;
      }

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
      }

      const data = await response.json();
      const content = data.content[0].text;
      
      let jsonStr = content.trim();
      if (jsonStr.startsWith('```')) {
        jsonStr = jsonStr.replace(/```json?\n?/g, '').replace(/```/g, '').trim();
      }
      
      const parsed = JSON.parse(jsonStr);
      
      setResult({
        reflection: parsed.reflection,
        oneThing: parsed.oneThing,
        shadowList: parsed.otherTasks || []
      });
      setView('results');

    } catch (err) {
      console.error('Error:', err);
      
      // Check if it's a quota/billing related error
      if (err.message.includes('402') || err.message.includes('429') || err.message.includes('quota')) {
        setShowLimitModal(true);
        setView('input');
      } else {
        setError(err.message);
        setView('input');
      }
    }
  };

  const handleReset = () => {
    setView('input');
    setInputText('');
    setResult(null);
    setError(null);
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#F5F0E8',
      fontFamily: "'DM Sans', system-ui, sans-serif",
      color: '#4A3728'
    }}>
      {/* Limit Modal */}
      {showLimitModal && (
        <LimitModal onClose={() => setShowLimitModal(false)} />
      )}

      {/* Header */}
      <header style={{
        padding: '1.5rem 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem'
        }}>
          <Logo size={32} />
          <span style={{
            fontFamily: 'Georgia, serif',
            fontSize: '1.5rem',
            color: '#4A3728',
            letterSpacing: '-0.02em'
          }}>
            braindump
          </span>
        </div>
        <button
          onClick={handleLogout}
          style={{
            background: 'none',
            border: 'none',
            color: '#8B7355',
            fontSize: '0.85rem',
            cursor: 'pointer',
            padding: '0.5rem'
          }}
        >
          Log out
        </button>
      </header>

      {/* Main Content */}
      <main style={{
        maxWidth: '640px',
        margin: '0 auto',
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 'calc(100vh - 100px)'
      }}>
        
        {/* Error Display */}
        {error && (
          <div style={{
            backgroundColor: '#FEF2F2',
            border: '1px solid #FCA5A5',
            borderRadius: '8px',
            padding: '1rem',
            marginBottom: '1rem',
            width: '100%',
            color: '#991B1B'
          }}>
            Error: {error}
          </div>
        )}

        {/* Input View */}
        {view === 'input' && (
          <div style={{ width: '100%', animation: 'fadeIn 0.4s ease-out' }}>
            <h1 style={{
              fontFamily: 'Georgia, serif',
              fontSize: '1.75rem',
              color: '#4A3728',
              marginBottom: '1.5rem',
              textAlign: 'center',
              letterSpacing: '-0.01em',
              fontWeight: 'normal'
            }}>
              What's in your head right now?
            </h1>
            
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Just start typing. No structure needed."
              autoFocus
              style={{
                width: '100%',
                minHeight: '200px',
                padding: '1.25rem 1.5rem',
                fontFamily: "'DM Sans', system-ui, sans-serif",
                fontSize: '1rem',
                lineHeight: '1.6',
                color: '#4A3728',
                backgroundColor: '#FFFDF9',
                border: '1px solid #8B7355',
                borderRadius: '12px',
                resize: 'none',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
            
            <button
              onClick={handleUnload}
              disabled={inputText.trim().length < 10}
              style={{
                display: 'block',
                width: '100%',
                marginTop: '1.25rem',
                padding: '1rem 2rem',
                fontFamily: "'DM Sans', system-ui, sans-serif",
                fontSize: '1rem',
                fontWeight: '500',
                color: '#FFFDF9',
                backgroundColor: inputText.trim().length < 10 ? '#8B7355' : '#4A3728',
                border: 'none',
                borderRadius: '8px',
                cursor: inputText.trim().length < 10 ? 'not-allowed' : 'pointer',
                transition: 'background 0.2s ease'
              }}
            >
              Unload
            </button>
          </div>
        )}

        {/* Loading View */}
        {view === 'loading' && (
          <div style={{ textAlign: 'center' }}>
            <p style={{
              fontFamily: 'Georgia, serif',
              fontSize: '1.5rem',
              fontStyle: 'italic',
              color: '#6B5344'
            }}>
              Sorting what matters...
            </p>
          </div>
        )}

        {/* Results View */}
        {view === 'results' && result && (
          <div style={{ width: '100%', animation: 'fadeIn 0.5s ease-out' }}>
            <p style={{
              fontFamily: 'Georgia, serif',
              fontSize: '1.25rem',
              fontStyle: 'italic',
              color: '#6B5344',
              textAlign: 'center',
              marginBottom: '2.5rem',
              lineHeight: '1.5'
            }}>
              {result.reflection}
            </p>

            <div style={{
              backgroundColor: '#FFFDF9',
              border: '2px solid #4A3728',
              borderRadius: '12px',
              padding: '2rem',
              marginBottom: '2rem'
            }}>
              <div style={{
                fontSize: '0.75rem',
                fontWeight: '500',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#8B7355',
                marginBottom: '0.75rem'
              }}>
                Your one thing
              </div>
              <p style={{
                fontFamily: 'Georgia, serif',
                fontSize: '1.5rem',
                color: '#4A3728',
                lineHeight: '1.4',
                margin: 0
              }}>
                {result.oneThing}
              </p>
            </div>

            {result.shadowList && result.shadowList.length > 0 && (
              <div style={{
                marginBottom: '2rem',
                padding: '0 0.5rem'
              }}>
                <p style={{
                  fontSize: '0.8rem',
                  color: '#8B7355',
                  marginBottom: '0.75rem'
                }}>
                  You don't need to think about these right now.
                </p>
                <ul style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0
                }}>
                  {result.shadowList.map((item, index) => (
                    <li key={index} style={{
                      fontSize: '0.9rem',
                      color: '#6B5344',
                      padding: '0.4rem 0',
                      paddingLeft: '1rem',
                      opacity: 0.75,
                      position: 'relative'
                    }}>
                      <span style={{
                        position: 'absolute',
                        left: 0,
                        color: '#8B7355'
                      }}>•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <p style={{
              textAlign: 'center',
              fontFamily: 'Georgia, serif',
              fontSize: '1.1rem',
              color: '#4A3728',
              marginBottom: '2rem',
              padding: '1rem 0',
              borderTop: '1px solid rgba(74, 55, 40, 0.15)',
              borderBottom: '1px solid rgba(74, 55, 40, 0.15)'
            }}>
              Do this one thing and leave the rest at the door.
            </p>

            <button
              onClick={handleReset}
              style={{
                display: 'block',
                width: '100%',
                padding: '1rem 2rem',
                fontFamily: "'DM Sans', system-ui, sans-serif",
                fontSize: '1rem',
                fontWeight: '500',
                color: '#FFFDF9',
                backgroundColor: '#4A3728',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'background 0.2s ease'
              }}
            >
              Dump again
            </button>
          </div>
        )}
      </main>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
