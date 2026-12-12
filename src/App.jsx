import { Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout.jsx'
import AboutPage from './pages/AboutPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import ExplorePage from './pages/ExplorePage.jsx'
import ManagePage from './pages/ManagePage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import TaskDetailPage from './pages/TaskDetailPage.jsx'
import useLocalStorage from './hooks/useLocalStorage.js'

function isTaskList(value) {
  return (
    Array.isArray(value) &&
    value.every(
      (task) =>
        task !== null &&
        typeof task === 'object' &&
        Number.isSafeInteger(task.id) &&
        typeof task.judul === 'string' &&
        typeof task.mapel === 'string' &&
        typeof task.deadline === 'string' &&
        typeof task.selesai === 'boolean' &&
        typeof task.prioritas === 'boolean',
    )
  )
}

function App() {
  const [tasks, setTasks, storageError] = useLocalStorage(
    'studytrack-tasks',
    [],
    isTaskList,
  )

  function addTask(taskDetails) {
    return setTasks((currentTasks) => {
      let id = Date.now()
      while (currentTasks.some((task) => task.id === id)) {
        id += 1
      }

      return [
        ...currentTasks,
        {
          ...taskDetails,
          id,
          selesai: false,
          prioritas: taskDetails.prioritas ?? false,
        },
      ]
    })
  }

  function updateTask(updatedTask) {
    return setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task,
      ),
    )
  }

  function toggleTaskPriority(taskId) {
    return setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, prioritas: !task.prioritas } : task,
      ),
    )
  }

  function deleteTask(taskId) {
    return setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    )
  }

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route
          path="/"
          element={<DashboardPage tasks={tasks} />}
        />
        <Route
          path="/explore"
          element={
            <ExplorePage
              tasks={tasks}
              storageError={storageError}
              onTogglePriority={toggleTaskPriority}
              onUpdateTask={updateTask}
            />
          }
        />
        <Route
          path="/explore/:id"
          element={<TaskDetailPage tasks={tasks} />}
        />
        <Route
          path="/manage"
          element={
            <ManagePage
              tasks={tasks}
              storageError={storageError}
              onAddTask={addTask}
              onUpdateTask={updateTask}
              onDeleteTask={deleteTask}
            />
          }
        />
        <Route
          path="/about"
          element={<AboutPage />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
