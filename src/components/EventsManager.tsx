import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Users, Plus, X, Edit, Trash2 } from 'lucide-react';
import { Event } from '../types';

interface EventsManagerProps {
  events: Event[];
  onAddEvent: (event: Omit<Event, 'id' | 'createdAt'>) => void;
  onUpdateEvent: (event: Event) => void;
  onDeleteEvent: (id: number) => void;
  onSelectEvent: (eventId: number) => void;
  currentEventId?: number;
}

export default function EventsManager({
  events,
  onAddEvent,
  onUpdateEvent,
  onDeleteEvent,
  onSelectEvent,
  currentEventId
}: EventsManagerProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    date: '',
    startTime: '',
    endTime: '',
    maxParticipants: ''
  });

  const now = new Date();
  const upcomingEvents = events
    .filter(e => new Date(e.date) >= now || e.status === 'ongoing')
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  const pastEvents = events
    .filter(e => new Date(e.date) < now && e.status === 'completed')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingEvent) {
      onUpdateEvent({
        ...editingEvent,
        title: formData.title,
        location: formData.location,
        date: formData.date,
        startTime: formData.startTime,
        endTime: formData.endTime,
        maxParticipants: formData.maxParticipants ? parseInt(formData.maxParticipants) : undefined
      });
    } else {
      onAddEvent({
        title: formData.title,
        location: formData.location,
        date: formData.date,
        startTime: formData.startTime,
        endTime: formData.endTime,
        maxParticipants: formData.maxParticipants ? parseInt(formData.maxParticipants) : undefined,
        status: 'upcoming'
      });
    }

    setShowForm(false);
    setEditingEvent(null);
    setFormData({
      title: '',
      location: '',
      date: '',
      startTime: '',
      endTime: '',
      maxParticipants: ''
    });
  };

  const handleEdit = (event: Event) => {
    setEditingEvent(event);
    setFormData({
      title: event.title,
      location: event.location,
      date: event.date,
      startTime: event.startTime,
      endTime: event.endTime,
      maxParticipants: event.maxParticipants?.toString() || ''
    });
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingEvent(null);
    setFormData({
      title: '',
      location: '',
      date: '',
      startTime: '',
      endTime: '',
      maxParticipants: ''
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Calendar size={24} />
          Événements
        </h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition flex items-center gap-2"
        >
          <Plus size={20} />
          Nouvel événement
        </button>
      </div>

      {showForm && (
        <div className="mb-6 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-bold mb-3">
            {editingEvent ? 'Modifier l\'événement' : 'Nouvel événement'}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="text"
              placeholder="Titre de l'événement"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <input
              type="text"
              placeholder="Lieu"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              required
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <div className="grid grid-cols-3 gap-2">
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
                className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="time"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                required
                className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="time"
                value={formData.endTime}
                onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                required
                className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <input
              type="number"
              placeholder="Nombre max de participants (optionnel)"
              value={formData.maxParticipants}
              onChange={(e) => setFormData({ ...formData, maxParticipants: e.target.value })}
              min="2"
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
              >
                {editingEvent ? 'Modifier' : 'Créer'}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition"
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Événements à venir */}
      <div className="mb-6">
        <h3 className="font-bold text-lg mb-3 text-green-600">📅 À venir</h3>
        {upcomingEvents.length === 0 ? (
          <p className="text-gray-500 text-sm">Aucun événement à venir</p>
        ) : (
          <div className="space-y-2">
            {upcomingEvents.map(event => (
              <div
                key={event.id}
                className={`p-4 rounded-lg border-2 transition cursor-pointer ${
                  currentEventId === event.id
                    ? 'bg-blue-50 border-blue-500'
                    : 'bg-gray-50 border-gray-200 hover:border-blue-300'
                }`}
                onClick={() => onSelectEvent(event.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-bold text-lg">{event.title}</h4>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <MapPin size={16} />
                        {event.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={16} />
                        {new Date(event.date).toLocaleDateString('fr-FR')}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={16} />
                        {event.startTime} - {event.endTime}
                      </span>
                      {event.maxParticipants && (
                        <span className="flex items-center gap-1">
                          <Users size={16} />
                          Max {event.maxParticipants}
                        </span>
                      )}
                    </div>
                    {event.status === 'ongoing' && (
                      <span className="inline-block mt-2 px-2 py-1 bg-green-500 text-white text-xs rounded-full">
                        En cours
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEdit(event);
                      }}
                      className="text-blue-500 hover:text-blue-700"
                    >
                      <Edit size={18} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm('Supprimer cet événement ?')) {
                          onDeleteEvent(event.id);
                        }
                      }}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 3 derniers événements passés */}
      {pastEvents.length > 0 && (
        <div>
          <h3 className="font-bold text-lg mb-3 text-gray-600">📋 Derniers événements</h3>
          <div className="space-y-2">
            {pastEvents.map(event => (
              <div
                key={event.id}
                className="p-3 bg-gray-100 rounded-lg text-sm opacity-75"
              >
                <div className="font-medium">{event.title}</div>
                <div className="text-gray-600 text-xs mt-1">
                  {new Date(event.date).toLocaleDateString('fr-FR')} • {event.location}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}