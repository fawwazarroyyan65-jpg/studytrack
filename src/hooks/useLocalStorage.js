import { useRef, useState } from 'react'

function readStoredValue(key, initialValue, validateValue) {
  try {
    const storedValue = window.localStorage.getItem(key)
    if (storedValue === null) {
      return { value: initialValue, error: null }
    }

    const parsedValue = JSON.parse(storedValue)
    if (!validateValue(parsedValue)) {
      throw new Error('Data tersimpan memiliki format yang tidak sesuai.')
    }

    return { value: parsedValue, error: null }
  } catch (error) {
    console.error(`Gagal membaca data "${key}" dari localStorage.`, error)
    return {
      value: initialValue,
      error:
        'Data tugas tersimpan tidak dapat dibaca. Daftar sementara dimulai kosong; penyimpanan akan dicoba lagi saat ada perubahan.',
    }
  }
}

function useLocalStorage(key, initialValue, validateValue) {
  const [storedState, setStoredState] = useState(() =>
    readStoredValue(key, initialValue, validateValue),
  )
  const valueRef = useRef(storedState.value)

  function setValue(valueOrUpdater) {
    const nextValue =
      typeof valueOrUpdater === 'function'
        ? valueOrUpdater(valueRef.current)
        : valueOrUpdater

    if (!validateValue(nextValue)) {
      const error = 'Perubahan data tugas tidak valid dan tidak disimpan.'
      console.error(error)
      setStoredState((currentState) => ({ ...currentState, error }))
      return false
    }

    try {
      window.localStorage.setItem(key, JSON.stringify(nextValue))
      valueRef.current = nextValue
      setStoredState({ value: nextValue, error: null })
      return true
    } catch (error) {
      console.error(`Gagal menyimpan data "${key}" ke localStorage.`, error)
      setStoredState((currentState) => ({
        ...currentState,
        error:
          'Tugas gagal disimpan di browser. Periksa izin dan ruang penyimpanan browser, lalu coba lagi.',
      }))
      return false
    }
  }

  return [storedState.value, setValue, storedState.error]
}

export default useLocalStorage
